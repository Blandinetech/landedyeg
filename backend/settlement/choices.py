FAMILY_SITUATION_CHOICES = (
        ('single', 'Single, no dependents'),
        ('couple', 'Couple, no dependents'),
        ('family_with_kids', 'Family with kids'),
    )

ENGLISH_LEVEL_CHOICES = (
        ('beginner', "I have little to no English"),
        ('functional', "I can have everyday conversations"),
        ('fluent', "I am fluent or native level"),
    )

SAVINGS_LEVEL_CHOICES = (
        ('low', "Little to no savings"),
        ('moderate', "3 to 6 months of living expenses"),
        ('comfortable', "More than 6 months of living expenses"),
    )

HOUSING_SITUATION_CHOICES = (
        ('temporary_looking', "Staying temporarily (friend/Airbnb) - looking for a place"),
        ('family_member', "Staying with family - not looking for a place yet"),
        ('has_own_place', "I already have my own apartment"),
    )

TRANSPORT_PLAN_CHOICES = (
        ('no_plan', "I don't have a transport plan yet"),
        ('public_transit', "I plan to use public transit (ETS)"),
        ('want_car', "I want to buy a car"),
        ('has_car', "I already have a car"),
    )

NETWORK_CHOICES = (
        ('no_network', "I don't know anyone in Edmonton"),
        ('few_contacts', "I know a few people"),
        ('strong_network', "I have a strong community here"),
    )

SCHOOL_TYPE_CHOICES = (
        ('english', "English school"),
        ('french', "French school (Francophone)"),
        ('french_immersion', "French immersion"),
        ('religious', "Religious school"),
    )

PRIMARY_LANGUAGE_CHOICES = (
        ('english', "English"),
        ('french', "French"),
        ('other', "Another language"),
    )

PHASE_CHOICES = (
    ('first_72_hours', 'First 72 hours'),
    ('week_1_2', 'Week 1-2'),
    ('week_2_4', 'Week 2-4'),
    ('month_1_6', 'Month 1-6'),
)