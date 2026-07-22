from django.db import models
from django.conf import settings

# Create your models here.



class UserProfile(models.Model):

    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)

    family_situation = models.CharField(max_length=50)
    english_level = models.CharField(max_length=50)
    primary_language = models.CharField(max_length=50)
    has_job_offer = models.BooleanField()
    savings_level = models.CharField(max_length=50)
    housing_situation = models.CharField(max_length=50)
    needs_furniture = models.BooleanField()
    transport_plan = models.CharField(max_length=50)
    has_network = models.CharField(max_length=50)
    needs_credential_recognition = models.BooleanField()
    needs_survival_job = models.BooleanField()
    needs_resume_help = models.BooleanField()
    wants_to_return_to_school = models.BooleanField()
    preferred_school_type = models.CharField(max_length=50)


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
    phase_name = models.CharField(max_length=50)
    order = models.IntegerField()

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.phase_name
    

    
class Step(models.Model):
    phase = models.ForeignKey(Phase, on_delete=models.CASCADE, related_name='steps')
    title = models.CharField(max_length=100)
    description = models.TextField()
    link = models.URLField()
    completed = models.BooleanField()
    order =models.IntegerField()

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title