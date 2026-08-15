from .models import ActionPlan, Phase, Step


def generate_action_plan(user_profile):
    action_plan = ActionPlan.objects.create(user=user_profile.user)

    phase_72h = Phase.objects.create(action_plan=action_plan, phase_name='first_72_hours', order=1)
    phase_week_1_2 = Phase.objects.create(action_plan=action_plan, phase_name='week_1_2', order=2)
    phase_week_2_4 = Phase.objects.create(action_plan=action_plan, phase_name='week_2_4', order=3)
    phase_month_1_6 = Phase.objects.create(action_plan=action_plan, phase_name='month_1_6', order=4)

    # Test rule
    if user_profile.needs_furniture:
        Step.objects.create(
            phase=phase_72h,
            title="Find affordable furniture",
            description="Explore free, donated and second-hand furniture options to furnish your home.",
            tip="Prioritize free or donated items first to protect your savings for rent and essentials.",
            order=1,
        )

    return action_plan  