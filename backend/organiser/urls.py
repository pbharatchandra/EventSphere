from django.urls import path
from .views import OrganiserApplicationCreateAPIView

urlpatterns = [
    path(
        "apply/",
        OrganiserApplicationCreateAPIView.as_view(),
        name="organiser-apply",
    ),
]