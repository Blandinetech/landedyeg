from django.contrib.auth import get_user_model
from django.urls import reverse

from rest_framework import status
from rest_framework.test import APITestCase

from settlement.models import ActionPlan, Phase, Step

User = get_user_model()


class StepApiViewTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email="user@example.com",
            password="password123",
        )

        self.other_user = User.objects.create_user(
            email="other_user@example.com",
            password="password123",
        )

        self.step = self.create_step(
            user=self.user,
            title="Get a SIN",
        )

        self.other_step = self.create_step(
            user=self.other_user,
            title="Open a bank account",
        )

        self.steps_url = reverse("step-api")

        self.step_url = reverse(
            "steps-details",
            args=[self.step.id],
        )

        self.other_step_url = reverse(
            "steps-details",
            args=[self.other_step.id],
        )

    def create_step(self, user, title):
        action_plan = ActionPlan.objects.create(
            user=user,
        )

        phase = Phase.objects.create(
            action_plan=action_plan,
            phase_name="first_72_hours",
            order=1,
        )

        return Step.objects.create(
            phase=phase,
            title=title,
            description="Step description",
            order=1,
        )

    def authenticate_user(self):
        self.client.force_authenticate(
            user=self.user
        )

    def test_list_requires_authentication(self):
        response = self.client.get(
            self.steps_url
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED,
        )

    def test_detail_requires_authentication(self):
        response = self.client.get(
            self.step_url
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED,
        )

    def test_list_returns_only_current_users_steps(self):
        self.authenticate_user()

        response = self.client.get(
            self.steps_url
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        self.assertEqual(
            len(response.data),
            1,
        )

        self.assertEqual(
            response.data[0]["id"],
            self.step.id,
        )

    def test_user_can_read_own_step(self):
        self.authenticate_user()

        response = self.client.get(
            self.step_url
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        self.assertEqual(
            response.data["title"],
            "Get a SIN",
        )

    def test_user_cannot_read_other_users_step(self):
        self.authenticate_user()

        response = self.client.get(
            self.other_step_url
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_404_NOT_FOUND,
        )

    def test_user_can_mark_own_step_completed(self):
        self.authenticate_user()

        response = self.client.patch(
            self.step_url,
            {"completed": True},
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        self.step.refresh_from_db()

        self.assertTrue(
            self.step.completed
        )

    def test_user_cannot_update_other_users_step(self):
        self.authenticate_user()

        response = self.client.patch(
            self.other_step_url,
            {"completed": True},
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_404_NOT_FOUND,
        )

        self.other_step.refresh_from_db()

        self.assertFalse(
            self.other_step.completed
        )

    def test_patch_cannot_change_protected_fields(self):
        self.authenticate_user()

        original_phase_id = self.step.phase_id

        self.client.patch(
            self.step_url,
            {
                "title": "Hacked title",
                "phase": self.other_step.phase_id,
                "completed": True,
            },
            format="json",
        )

        self.step.refresh_from_db()

        self.assertEqual(
            self.step.title,
            "Get a SIN",
        )

        self.assertEqual(
            self.step.phase_id,
            original_phase_id,
        )

        self.assertTrue(
            self.step.completed
        )