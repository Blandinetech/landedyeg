from .models import ActionPlan, Phase, Step
from django.db import transaction


# Create the 4 fixed MVP phases for each user's action plan 
# and return a lookup dictionary
def _create_phases(action_plan):
    return {
        '72h': Phase.objects.create(
            action_plan=action_plan,
            phase_name='first_72_hours',
            order=1
        ),
        'week_1_2': Phase.objects.create(
            action_plan=action_plan,
            phase_name='week_1_2',
            order=2
        ),
        'week_2_4': Phase.objects.create(
            action_plan=action_plan,
            phase_name='week_2_4',
            order=3
        ),
        'month_1_6': Phase.objects.create(
            action_plan=action_plan,
            phase_name='month_1_6',
            order=4
        ),
    }


class _StepOrderTracker:
    """Keep track of step order within each phase of the action plan."""
    def __init__(self):
        self._last_orders = {}

    def get_next_order(self, phase):
        next_order = self._last_orders.get(phase.id, 0) + 1
        self._last_orders[phase.id] = next_order
        return next_order


# Create a step and assign its next order automatically
def _add_step(order_tracker, phase, title, description, tip="", link=""):
    Step.objects.create(
        phase=phase,
        title=title,
        description=description,
        tip=tip,
        link=link,
        order=order_tracker.get_next_order(phase),
    )

# Build a personalized action plan based on the user's situation

# ---------------------------------------------------------------------------
# Family and Children
# ---------------------------------------------------------------------------

# Generate family-related steps when the profile indicates family_with_kids.
def _add_family_steps(user_profile, phases, order_tracker):
    if user_profile.family_situation != 'family_with_kids':
        return

    _add_step(
        order_tracker,
        phases['72h'],
        title="Check the benefits available to your family",
        description=(
            "If you have children, make sure you understand the family benefits "
            "you may be eligible for, including the Canada Child Benefit (CCB) "
            "and Alberta Child and Family Benefit (ACFB). Check your eligibility "
            "and learn how to apply."
        ),
        tip=(
            "Settling in is already a lot to handle, but don't put family benefits "
            "at the bottom of the list. Check what your family may be eligible for "
            "as early as possible."
        ),
        link="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-apply.html",
    )

    school_text = {
        'english': (
            "For your child's schooling, explore English-language public or "
            "Catholic school options in Edmonton."
        ),
        'french': (
            "For your child's schooling, explore Francophone school options "
            "through the relevant French school authority."
        ),
        'french_immersion': (
            "For your child's schooling, explore French Immersion programs "
            "and entry points by grade."
        ),
        'religious': (
            "For your child's schooling, explore faith-based school options "
            "that match your family's needs."
        ),
    }.get(user_profile.preferred_school_type, "")

    _add_step(
        order_tracker,
        phases['week_1_2'],
        title="Get your children's childcare and school plans moving",
        description=(
            "Explore childcare options and available subsidies. "
            f"{school_text}"
        ),
        tip=(
            "Don't wait until you urgently need a daycare or school place. "
            "Start researching early because availability and registration "
            "requirements can vary."
        ),
        link="https://www.alberta.ca/child-care-subsidy-program",
    )

    _add_step(
        order_tracker,
        phases['week_2_4'],
        title="Check how your family's first weeks are going",
        description=(
            "Take some time to review your family's childcare, school, "
            "transportation and daily needs. Make sure the arrangements you "
            "made during your first weeks are working and identify anything "
            "that still needs attention."
        ),
        tip=(
            "You don't have to have everything figured out immediately. "
            "Use your first few weeks to see what works for your family "
            "and make adjustments where needed."
        ),
    )

    _add_step(
        order_tracker,
        phases['month_1_6'],
        title="Start planning for your children's future",
        description=(
            "Learn about education savings options such as the Registered "
            "Education Savings Plan (RESP) and available government incentives. "
            "For older children approaching post-secondary education, explore "
            "funding and program options rather than assuming university is "
            "the only path."
        ),
        tip=(
            "When you're focused on settling down, your children's future can "
            "easily become tomorrow's problem. Learning about education savings "
            "early can help you avoid missing opportunities later."
        ),
        link="https://www.canada.ca/en/services/benefits/education/education-savings.html",
    )


# ---------------------------------------------------------------------------
# English Level
# ---------------------------------------------------------------------------

# Generate English-related steps based on the user's self-assessed level.
def _add_english_steps(user_profile, phases, order_tracker):
    level = user_profile.english_level

    if level == 'beginner':
        _add_step(
            order_tracker,
            phases['week_1_2'],
            title="Find out where you stand in English",
            description=(
                "Book a language assessment to understand your current level "
                "and identify the right next step for your learning. As a "
                "permanent resident, you may also be eligible for free "
                "government-funded language classes."
            ),
            tip=(
                "Don't pay for private English classes before checking whether "
                "you qualify for funded or subsidized newcomer programs."
            ),
            link="https://www.canada.ca/en/immigration-refugees-citizenship/services/settle-canada/language-skills/classes.html",
        )

        _add_step(
            order_tracker,
            phases['week_2_4'],
            title="Start improving your English",
            description=(
                "Explore government-funded or subsidized English classes that "
                "match your assessed level. While you wait or study, use free "
                "resources to practice English every day."
            ),
            tip=(
                "You don't need perfect English before you start participating "
                "in Canadian life. Learn, practice and use the language at the "
                "same time."
            ),
            link="https://www.canada.ca/en/immigration-refugees-citizenship/services/settle-canada/language-skills/classes.html",
        )

    elif level == 'functional':
        _add_step(
            order_tracker,
            phases['week_1_2'],
            title="Get your English level assessed",
            description=(
                "Book a language assessment to confirm your level and identify "
                "the areas that would help you most in everyday life, work or "
                "further education."
            ),
            tip=(
                "Your everyday English may be good enough for conversation, "
                "but an assessment can help you identify what you need for "
                "work or school."
            ),
            link="https://www.canada.ca/en/immigration-refugees-citizenship/services/settle-canada/language-skills/classes.html",
        )

        _add_step(
            order_tracker,
            phases['week_2_4'],
            title="Strengthen the English you need for your goals",
            description=(
                "Explore government-funded or subsidized English classes, "
                "especially workplace or job-related English if it matches "
                "your goals. Continue practicing with free resources."
            ),
            tip=(
                "Don't focus only on grammar. Practice the English you will "
                "actually use at work, at school and in everyday situations."
            ),
            link="https://www.canada.ca/en/immigration-refugees-citizenship/services/settle-canada/language-skills/classes.html",
        )

    elif level == 'fluent':
        _add_step(
            order_tracker,
            phases['week_1_2'],
            title="Check whether you need proof of English proficiency",
            description=(
                "Being fluent does not always mean you can skip an English "
                "language test. Check the exact requirements of the school, "
                "employer or organization you are applying to."
            ),
            tip=(
                "Don't pay for IELTS, Duolingo or another test just because "
                "you think you might need it. Check the exact requirement first "
                "and take a test that the organization accepts."
            ),
        )


# ---------------------------------------------------------------------------
# Primary Language: find support in a familiar language
# ---------------------------------------------------------------------------

# Generate steps that connect the user to resources in their primary language.
# English speakers do not receive language-specific steps in this MVP.
def _add_primary_language_steps(user_profile, phases, order_tracker):
    language = user_profile.primary_language

    if language == 'french':
        _add_step(
            order_tracker,
            phases['week_1_2'],
            title="Explore French-language newcomer resources",
            description=(
                "Explore Francophone newcomer, settlement, employment and "
                "community resources in Edmonton. These services can help you "
                "access important information and support in French."
            ),
            tip=(
                "Using French-language services can make your first steps easier, "
                "but don't limit yourself to French resources forever. Keep building "
                "your ability to navigate Edmonton's English-speaking environment."
            ),
            link="https://www.alberta.ca/make-alberta-your-home",
        )

    elif language == 'other':
        _add_step(
            order_tracker,
            phases['week_1_2'],
            title="Find support in a language you are comfortable with",
            description=(
                "Look for newcomer organizations that offer multilingual support "
                "or interpretation. This can help you understand important services "
                "while you continue building your English."
            ),
            tip=(
                "Using interpretation when you need it is better than making an "
                "important decision without fully understanding the information."
            ),
            link="https://www.alberta.ca/make-alberta-your-home",
        )


# ---------------------------------------------------------------------------
# Employment: job offer, financial urgency and survival work
# ---------------------------------------------------------------------------

def _add_employment_steps(user_profile, phases, order_tracker):

    # A confirmed job offer takes priority over job-search rules
    if user_profile.has_job_offer:
        _add_step(
            order_tracker,
            phases['week_1_2'],
            title="Get ready to start your new job",
            description=(
                "Review your job offer and employment conditions, prepare the "
                "documents needed for onboarding, and organize your first months "
                "of expenses around your new income."
            ),
            tip=(
                "Getting the job is a big step, but don't stop planning there. "
                "Use your first months of income to build stability rather than "
                "immediately increasing your spending."
            ),
        )

        if user_profile.needs_credential_recognition:
            _add_step(
                order_tracker,
                phases['week_1_2'],
                title="Confirm whether your role requires credential recognition",
                description=(
                    "Even with a job offer, confirm whether your profession requires "
                    "credential recognition, assessment or licensing before or during "
                    "employment."
                ),
                tip=(
                    "A job offer does not automatically remove professional "
                    "requirements. Check what your profession requires before "
                    "assuming you can start practicing without additional steps."
                ),
                link="https://www.alberta.ca/foreign-qualification-recognition",
            )

        return

    savings = user_profile.savings_level

    if savings == 'low':
        _add_step(
            order_tracker,
            phases['72h'],
            title="Start looking for income now",
            description=(
                "If your savings are limited, make finding income a priority. "
                "Use several approaches: employment services, local employers, "
                "job boards, agencies and in-person applications where appropriate."
            ),
            tip=(
                "Don't spend all your time waiting for the perfect job or applying "
                "only online. When money is tight, be active and use every "
                "reasonable way to find work."
            ),
            link="https://www.alberta.ca/employment-services",
        )

        if user_profile.needs_survival_job:
            _add_step(
                order_tracker,
                phases['week_1_2'],
                title="Consider a survival job while building your career",
                description=(
                    "A temporary or entry-level job can give you immediate income "
                    "while you continue working toward a longer-term career that "
                    "matches your experience and goals."
                ),
                tip=(
                    "A survival job is a bridge, not a definition of your career. "
                    "Use it to stabilize your situation while continuing to work "
                    "toward your longer-term goal."
                ),
                link="https://www.alberta.ca/training-and-employment-services-directory",
            )

        _add_step(
            order_tracker,
            phases['week_1_2'],
            title="Protect the money you have",
            description=(
                "Prioritize essential expenses such as housing, food and "
                "transportation. Avoid using limited savings for purchases "
                "that can wait."
            ),
            tip=(
                "Your savings are buying you time. Protect that time until your "
                "income becomes more stable."
            ),
        )

    elif savings == 'moderate':
        _add_step(
            order_tracker,
            phases['week_1_2'],
            title="Start your job search before your savings run low",
            description=(
                "Begin looking for work while you still have financial breathing "
                "room. Explore roles related to your previous experience while "
                "checking Canadian recognition or licensing requirements where relevant."
            ),
            tip=(
                "Having some savings gives you more options, but it does not mean "
                "you should wait. Start building income before your savings become "
                "an emergency."
            ),
            link="https://www.alberta.ca/employment-services",
        )

        _add_step(
            order_tracker,
            phases['week_2_4'],
            title="Build a short-term and long-term career plan",
            description=(
                "Estimate your essential monthly expenses and how long your current "
                "savings could support you. At the same time, explore education, "
                "retraining or career options without committing your savings too quickly."
            ),
            tip=(
                "Use your financial breathing room to make a better decision, "
                "not to postpone the decision."
            ),
        )

        if user_profile.needs_survival_job:
            _add_step(
                order_tracker,
                phases['week_1_2'],
                title="Find income while keeping your options open",
                description=(
                    "If you need immediate income, consider a survival or temporary "
                    "job while continuing to look for opportunities that better match "
                    "your experience and long-term goals."
                ),
                tip=(
                    "The goal is not to choose between immediate income and your "
                    "career forever. Use short-term work as a bridge while you keep "
                    "moving toward your longer-term goal."
                ),
                link="https://www.alberta.ca/training-and-employment-services-directory",
            )

    elif savings == 'comfortable':
        _add_step(
            order_tracker,
            phases['week_2_4'],
            title="Use your financial breathing room wisely",
            description=(
                "Use your savings to think strategically about your next career move. "
                "Explore credential recognition, retraining, education or other options "
                "that support your long-term goals."
            ),
            tip=(
                "Having savings gives you time, not unlimited time. Use that flexibility "
                "to make a thoughtful career decision while continuing to build sustainable income."
            ),
        )

        if user_profile.needs_survival_job:
            _add_step(
                order_tracker,
                phases['week_1_2'],
                title="Decide how a survival job fits your bigger plan",
                description=(
                    "If you want to work immediately, look for a job that provides income "
                    "while leaving you enough time and energy to keep working toward your "
                    "long-term career."
                ),
                link="https://www.alberta.ca/training-and-employment-services-directory",
            )

    # Credential recognition without a job offer
    if user_profile.needs_credential_recognition:
        _add_step(
            order_tracker,
            phases['week_2_4'],
            title="Find out how your profession is recognized in Alberta",
            description=(
                "Your education and experience from abroad can still be valuable. "
                "Check whether your profession is regulated in Alberta. If it is, "
                "identify the regulatory body and learn its requirements. If it is "
                "not regulated, research what employers typically expect."
            ),
            tip=(
                "Don't assume that starting over is your only option. Before changing "
                "careers completely, find out whether your education, experience and "
                "skills can be recognized, assessed or upgraded in Canada."
            ),
            link="https://www.alberta.ca/foreign-qualification-recognition",
        )


# ---------------------------------------------------------------------------
# Housing: get settled without rushing
# ---------------------------------------------------------------------------

# Generate a housing step based on the user's current living situation.
def _add_housing_steps(user_profile, phases, order_tracker):
    situation = user_profile.housing_situation

    if situation == 'temporary_looking':
        _add_step(
            order_tracker,
            phases['week_1_2'],
            title="Start looking for a place you can afford",
            description=(
                "Explore reliable ways to find long-term housing in Edmonton. "
                "Compare rent, neighbourhood, transportation, utilities and "
                "lease requirements before committing."
            ),
            tip=(
                "Being new and needing a place quickly can make you rush. "
                "Look beyond the monthly rent and consider the total cost and "
                "location before signing a lease."
            ),
            link="https://www.alberta.ca/make-alberta-your-home",
        )

    elif situation == 'family_member':
        _add_step(
            order_tracker,
            phases['week_1_2'],
            title="Make the most of your temporary family housing",
            description=(
                "Use this period to settle in, learn your new environment, "
                "organize your finances and prepare for independent housing "
                "when the time is right."
            ),
            tip=(
                "Living with family can give you valuable time to get established. "
                "Clarify expectations, contribute to the household and use the "
                "opportunity to learn before making your next move."
            ),
        )

    

# ---------------------------------------------------------------------------
# Furnish your home without wasting your savings
# ---------------------------------------------------------------------------

# Generate a furniture step personalized by savings level when furniture is needed.
def _add_furniture_steps(user_profile, phases, order_tracker):
    if not user_profile.needs_furniture:
        return

    savings = user_profile.savings_level

    if savings == 'low':
        description = (
            "Prioritize free, donated and community furniture options. "
            "Look for good-quality second-hand items before spending money "
            "that you need for rent, food and transportation."
        )
        tip = (
            "You don't need to furnish your entire home at once. Start with "
            "what you actually need to live comfortably and safely."
        )

    elif savings == 'moderate':
        description = (
            "Furnish your home gradually. Compare free, donated, second-hand "
            "and new options, and prioritize essential items first."
        )
        tip = (
            "A new home can make you want to buy everything at once. Resist the "
            "urge and build your home gradually as your finances stabilize."
        )

    else:
        description = (
            "Furnish your home strategically by comparing new, second-hand "
            "and other affordable options while keeping a financial cushion "
            "for unexpected expenses."
        )
        tip = (
            "Having more savings doesn't mean you need to spend more. "
            "Set priorities before turning an empty home into an expensive project."
        )

    _add_step(
        order_tracker,
        phases['week_1_2'],
        title="Furnish your home without overspending",
        description=description,
        tip=tip,
    )


# ---------------------------------------------------------------------------
# Getting around Edmonton
# ---------------------------------------------------------------------------

# Generate a transportation step based on the user's transport plan.
def _add_transport_steps(user_profile, phases, order_tracker):
    plan = user_profile.transport_plan

    if plan == 'no_plan':
        _add_step(
            order_tracker,
            phases['week_1_2'],
            title="Set up a reliable way to get around Edmonton",
            description=(
                "You will need a reliable way to get to work, school, appointments "
                "and essential services. Start by learning how to use ETS and "
                "planning your most important routes."
            ),
            tip=(
                "You don't need to solve transportation forever on day one. "
                "Start with a reliable plan for your essential trips and adjust "
                "as your situation changes."
            ),
            link="https://www.edmonton.ca/ets/trip-tools",
        )

    elif plan == 'public_transit':
        _add_step(
            order_tracker,
            phases['week_1_2'],
            title="Get comfortable using Edmonton Transit",
            description=(
                "Learn how to plan your trips with ETS (Edmonton Transit Service), "
                "understand fares and passes, and test the routes you will use most."
            ),
            tip=(
                "Before your first important appointment or workday, test the route. "
                "Knowing where to go and how long it takes will make your first weeks "
                "much less stressful."
            ),
            link="https://www.edmonton.ca/ets/trip-tools",
        )

    elif plan == 'want_car':
        _add_step(
            order_tracker,
            phases['week_2_4'],
            title="Plan your car purchase carefully",
            description=(
                "Before buying a car, compare the total cost of ownership: purchase price, "
                "insurance, registration, fuel, maintenance and parking. If you consider "
                "a used vehicle, check its history and have it inspected independently "
                "before buying."
            ),
            tip=(
                "If you have limited savings, compare the full cost of owning a car with "
                "using public transit before making a commitment."
            ),
        )



# ---------------------------------------------------------------------------
# Build a local support network
# ---------------------------------------------------------------------------

# Generate a networking step based on how connected the user already is, 
# personalized by primary language.
def _add_network_steps(user_profile, phases, order_tracker):
    network = user_profile.has_network

    language_note = ""

    if user_profile.primary_language == 'french':
        language_note = (
            " Since French is your primary language, also explore Francophone "
            "community groups and organizations."
        )
    elif user_profile.primary_language == 'other':
        language_note = (
            " You can also look for multilingual groups or organizations that "
            "offer interpretation."
        )

    if network == 'no_network':
        _add_step(
            order_tracker,
            phases['week_2_4'],
            title="Start building your Edmonton circle",
            description=(
                "You don't need to know many people when you arrive. Explore "
                "settlement organizations, communities connected to your country "
                "of origin, faith communities if relevant, professional groups, "
                "volunteering, local events and social-media groups."
                + language_note
            ),
            tip=(
                "Don't wait until you need a favour to build relationships. "
                "Show up regularly, contribute where you can and stay open to "
                "people outside your immediate community."
            ),
            link="https://www.alberta.ca/make-alberta-your-home",
        )

    elif network == 'few_contacts':
        _add_step(
            order_tracker,
            phases['week_2_4'],
            title="Grow the network you already have",
            description=(
                "Use the people you already know as a starting point. Explore "
                "newcomer services, volunteering, professional groups, community "
                "organizations, cultural or faith communities and local events "
                "to expand your circle."
                + language_note
            ),
            tip=(
                "One contact can introduce you to another. Stay curious and "
                "don't limit your network to people who have exactly the same "
                "background as you."
            ),
            link="https://www.alberta.ca/make-alberta-your-home",
        )

    elif network == 'strong_network':
        _add_step(
            order_tracker,
            phases['month_1_6'],
            title="Keep expanding beyond your existing network",
            description=(
                "Maintain the relationships you already have while remaining open "
                "to other communities, cultures and professional circles in Edmonton."
            ),
            tip=(
                "A strong network is an advantage. Use it, but don't stay inside "
                "one circle. One of the strengths of Canada is the diversity of "
                "people and communities you can learn from."
            ),
        )


# ---------------------------------------------------------------------------
# Resume help: connect with the right employment support
# ---------------------------------------------------------------------------

# Generate a resume-help step personalized by primary language and English level.
def _add_resume_help_steps(user_profile, phases, order_tracker):
    if not user_profile.needs_resume_help:
        return

    language = user_profile.primary_language

    if language == 'french':
        description = (
            "Look for Francophone newcomer employment organizations that provide "
            "free or low-cost help with Canadian-style resumes and local hiring practices."
        )
    elif language == 'other':
        description = (
            "Look for newcomer employment organizations that offer multilingual "
            "support or interpretation and can help you understand Canadian-style "
            "resumes and local hiring practices."
        )
    else:
        description = (
            "Look for government-funded or recognized newcomer employment organizations "
            "that provide free or low-cost help with Canadian-style resumes and local "
            "hiring practices."
        )

    tip = ""

    if language in ('french', 'other') and user_profile.english_level in (
        'functional',
        'fluent'
    ):
        tip = (
            "Your primary language is an important resource, but don't stay only "
            "within it. Since Edmonton's job market is largely English-speaking, "
            "also explore English-language employment services."
        )

    _add_step(
        order_tracker,
        phases['week_1_2'],
        title="Get help making your experience work in the Canadian job market",
        description=description,
        tip=tip,
        link="https://www.alberta.ca/training-and-employment-services-directory",
    )


# ---------------------------------------------------------------------------
# Education: choose your next direction
# ---------------------------------------------------------------------------

# Generate education-planning steps personalized by English level, when the user wants to return to school.
def _add_education_steps(user_profile, phases, order_tracker):
    if not user_profile.wants_to_return_to_school:
        return

    _add_step(
        order_tracker,
        phases['month_1_6'],
        title="Choose your next education or career direction",
        description=(
            "You don't have to follow exactly the same career path you had before "
            "coming to Canada. You can continue in your field, upgrade your "
            "qualifications or explore a new direction that fits your goals and "
            "the local job market. Compare cost, duration, prerequisites and "
            "employment prospects before committing."
        ),
        tip=(
            "Don't choose a program only because it sounds familiar. Ask yourself "
            "where you want to be in a few years and whether the program will "
            "actually help you get there."
        ),
    )

    level = user_profile.english_level

    if level == 'beginner':
        tip = (
            "If the program is taught in English, strengthening your English first "
            "may make the transition to school much easier."
        )
    elif level == 'functional':
        tip = (
            "Check the program's language requirements and consider strengthening "
            "your academic or workplace English before starting."
        )
    else:
        tip = (
            "Check the institution's exact admission and language requirements. "
            "If proof of English is required, use a test accepted by that institution."
        )

    _add_step(
        order_tracker,
        phases['month_1_6'],
        title="Explore how you could fund your studies",
        description=(
            "Explore education funding options that permanent residents may be "
            "eligible for. Compare the available support with the cost of the "
            "program before committing your savings."
        ),
        tip=tip,
        link="https://studentaid.alberta.ca/policy/student-aid-policy-manual/eligibility-for-student-loans-and-grants/student-eligibility/",
    )


# ---------------------------------------------------------------------------
# Generate the personalized action plan
# ---------------------------------------------------------------------------

# Entry point: create an ActionPlan with its 4 phases, then run every
# business rule against the given UserProfile to populate the Steps.

@transaction.atomic
def generate_action_plan(user_profile):
    action_plan = ActionPlan.objects.create(user=user_profile.user)

    phases = _create_phases(action_plan)
    order_tracker = _StepOrderTracker()

    _add_employment_steps(user_profile, phases, order_tracker)
    _add_family_steps(user_profile, phases, order_tracker)
    _add_english_steps(user_profile, phases, order_tracker)
    _add_primary_language_steps(user_profile, phases, order_tracker)
    _add_housing_steps(user_profile, phases, order_tracker)
    _add_furniture_steps(user_profile, phases, order_tracker)
    _add_transport_steps(user_profile, phases, order_tracker)
    _add_network_steps(user_profile, phases, order_tracker)
    _add_resume_help_steps(user_profile, phases, order_tracker)
    _add_education_steps(user_profile, phases, order_tracker)

    return action_plan