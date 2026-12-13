from django.urls import path
from .views import (
    OrganiserApplicationCreateAPIView,
    OrganiserEventListCreateAPIView,
    OrganiserEventDetailAPIView,
    OrganiserOrderListAPIView,
    OrganiserDashboardAPIView,
    OrganiserApplicationStatusAPIView,
    
)
urlpatterns = [
    # Organiser application
    path("apply/", OrganiserApplicationCreateAPIView.as_view(), name="organiser-apply"),

    # Organiser event management
    path("events/", OrganiserEventListCreateAPIView.as_view(), name="organiser-event-list-create"),
    path("events/<int:pk>/", OrganiserEventDetailAPIView.as_view(), name="organiser-event-detail"),
    path("orders/", OrganiserOrderListAPIView.as_view(), name="organiser-orders"),
    path(
    "dashboard/",
    OrganiserDashboardAPIView.as_view(),
    name="organiser-dashboard",
),
    path(
    "application-status/",
    OrganiserApplicationStatusAPIView.as_view(),
    name="application-status",
),
]