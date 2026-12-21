from rest_framework import serializers

from .models import UserProfile, ActionPlan, Phase, Step

class UserProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = UserProfile
        fields = '__all__'
        read_only_fields = ['user']

class StepSerializer(serializers.ModelSerializer):

    class Meta:
        model = Step
        fields = '__all__'
        read_only_fields = ['phase', 'title', 'description', 'tip', 'link', 'order']
        

class PhaseSerializer(serializers.ModelSerializer):
    steps = StepSerializer(many=True, read_only=True)

    class Meta:
        model = Phase
        fields = '__all__'


class ActionPlanSerializer(serializers.ModelSerializer):
    phases = PhaseSerializer(many=True, read_only=True)

    class Meta:
        model = ActionPlan
        fields = '__all__'


