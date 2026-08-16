from .models import ActionPlan, Phase, Step


def generate_action_plan(user_profile):
    action_plan = ActionPlan.objects.create(user=user_profile.user)

    phase_72h = Phase.objects.create(action_plan=action_plan, phase_name='first_72_hours', order=1)
    phase_week_1_2 = Phase.objects.create(action_plan=action_plan, phase_name='week_1_2', order=2)
    phase_week_2_4 = Phase.objects.create(action_plan=action_plan, phase_name='week_2_4', order=3)
    phase_month_1_6 = Phase.objects.create(action_plan=action_plan, phase_name='month_1_6', order=4)

    if user_profile.family_situation == 'family_with_kids':
        Step.objects.create(
                    phase=phase_72h,
                    title="Understand family benefits",
                    description="Explore the family benefits available to you, including the Canada Child Benefit (CCB) and Alberta Child and Family Benefit (ACFB). Check your eligibility and learn how to apply.",
                    tip="Don't wait until you are fully settled to look into family benefits. Check what you may be eligible for as soon as possible.",
                    order=1,
        )

        school_text = {
            'english': "For your child's schooling, explore English-language public or Catholic school options in Edmonton.",
            'french': "For your child's schooling, explore Francophone school options through the relevant French school authority.",
            'french_immersion': "For your child's schooling, explore French Immersion programs and entry points by grade.",
            'religious': "For your child's schooling, explore faith-based school options that match your family's needs.",
        }.get(user_profile.preferred_school_type, "")

        Step.objects.create(
            phase=phase_week_1_2,
            title="Arrange childcare and school",
            description=f"Explore childcare options and available subsidies. {school_text}",
            tip="Start researching childcare and school options early. Availability and registration requirements can vary.",
            order=2,
        )

        Step.objects.create(
                            phase=phase_week_2_4,
                            title="Review your family's needs",
                            description="Take some time to review your family's childcare, school, transportation and daily needs. Make sure the arrangements you made during your first weeks are working well and identify anything that still needs attention.",
                            tip="Your first few weeks are about adjusting. Don't worry about having everything figured out immediately. Review what is working and make changes where needed.",
                            order=3,
        )
        Step.objects.create(
                            phase=phase_month_1_6,
                            title="Plan for your children's future",
                            description="Learn about education savings options such as the Registered Education Savings Plan (RESP) and available government incentives. For older children, explore post-secondary education and student funding options.",
                            tip="Education savings is easy to overlook when you're focused on settling in. Learning about the options early can help you avoid missing opportunities later.",
                            order=4,
        )



    return action_plan  