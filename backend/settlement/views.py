from django.shortcuts import get_object_or_404
from rest_framework import viewsets
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .services import generate_action_plan
# Create your views here.

from .serializers import UserProfileSerializer, StepSerializer, PhaseSerializer, ActionPlanSerializer
from .models import UserProfile, ActionPlan, Phase, Step

class UserProfileViewset(viewsets.ModelViewSet):
    http_method_names = ['get', 'post']  # no put, patch, delete for this MVP
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return UserProfile.objects.filter(user=self.request.user)
    
    serializer_class = UserProfileSerializer

    def perform_create(self, serializer):
        user_profile = serializer.save(user=self.request.user)
        generate_action_plan(user_profile)


class ActionPlanViewset(viewsets.ReadOnlyModelViewSet):
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return ActionPlan.objects.filter(user=self.request.user)
    serializer_class = ActionPlanSerializer


class PhaseViewset(viewsets.ReadOnlyModelViewSet):
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Phase.objects.filter(action_plan__user=self.request.user)
    serializer_class = PhaseSerializer

class StepApiView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request, id=None):
        if id:
            step = get_object_or_404(Step, id=id, phase__action_plan__user=request.user)
            serializer = StepSerializer(step)
            return Response(serializer.data)
        steps = Step.objects.filter(phase__action_plan__user=self.request.user)
        serializer = StepSerializer(steps, many=True)
        return Response(serializer.data)
    
    def patch(self, request, id, partial=True):
        step = get_object_or_404(Step, id=id, phase__action_plan__user=request.user)
        serializer = StepSerializer(step, data=request.data, partial=partial)
        if serializer.is_valid():
            step = serializer.save()
            return Response(StepSerializer(step).data)
        return Response(serializer.errors, status=400)