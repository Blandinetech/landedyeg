from django.contrib import admin

from .models import UserProfile, ActionPlan, Phase, Step

# Register your models here.

admin.site.register(UserProfile)
admin.site.register(ActionPlan)
admin.site.register(Phase)
admin.site.register(Step)