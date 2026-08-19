from django.db import models
from django.conf import settings

from .choices import (
    FAMILY_SITUATION_CHOICES,
    ENGLISH_LEVEL_CHOICES,
    SAVINGS_LEVEL_CHOICES,
    HOUSING_SITUATION_CHOICES,
    TRANSPORT_PLAN_CHOICES,
    NETWORK_CHOICES,
    SCHOOL_TYPE_CHOICES,
    PRIMARY_LANGUAGE_CHOICES,
    PHASE_CHOICES,

) 

# Create your models here.



class UserProfile(models.Model):

    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)

    


    family_situation = models.CharField(max_length=50, choices=FAMILY_SITUATION_CHOICES)
    english_level = models.CharField(max_length=50, choices=ENGLISH_LEVEL_CHOICES)
    primary_language = models.CharField(max_length=50, choices=PRIMARY_LANGUAGE_CHOICES)
    has_job_offer = models.BooleanField()
    savings_level = models.CharField(max_length=50, choices=SAVINGS_LEVEL_CHOICES)
    housing_situation = models.CharField(max_length=50, choices=HOUSING_SITUATION_CHOICES)
    needs_furniture = models.BooleanField()
    transport_plan = models.CharField(max_length=50, choices=TRANSPORT_PLAN_CHOICES)
    has_network = models.CharField(max_length=50, choices=NETWORK_CHOICES)
    needs_credential_recognition = models.BooleanField()
    needs_survival_job = models.BooleanField()
    needs_resume_help = models.BooleanField()
    wants_to_return_to_school = models.BooleanField()
    preferred_school_type = models.CharField(max_length=50, blank=True, choices=SCHOOL_TYPE_CHOICES)


    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.first_name}'s profile"



class ActionPlan(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.first_name}'s action plan"


class Phase(models.Model):
    action_plan = models.ForeignKey(ActionPlan, on_delete=models.CASCADE, related_name='phases')
    phase_name = models.CharField(max_length=50, choices=PHASE_CHOICES)
    order = models.IntegerField()

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.phase_name
    

    
class Step(models.Model):
    phase = models.ForeignKey(Phase, on_delete=models.CASCADE, related_name='steps')
    title = models.CharField(max_length=100)
    description = models.TextField()
    tip = models.TextField(blank=True)
    link = models.URLField(blank=True)
    completed = models.BooleanField(default=False)
    order =models.IntegerField()

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title