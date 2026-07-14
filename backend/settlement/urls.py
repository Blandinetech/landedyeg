from django.urls import path

from .views import UserProfileViewset, ActionPlanViewset, PhaseViewset, StepApiView

from rest_framework.routers import DefaultRouter

# Router automatically generates CRUD urls for ViewSets
# avoiding manual path() implementation for each endpoint
router = DefaultRouter()

router.register('profile', UserProfileViewset, basename='user-profile')
router.register('action-plan', ActionPlanViewset, basename='action-plan')
router.register('phase', PhaseViewset, basename='phase')


urlpatterns = [
    # StepAPIView is manually routed because we need custom
    # id parameter in the path for the get and patch

    path('steps/', StepApiView.as_view(), name='step-api'),
    path('steps/<int:id>/', StepApiView.as_view(), name='steps-details'),
] + router.urls
