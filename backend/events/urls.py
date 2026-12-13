from django.urls import path
from .views import EventListAPIView, VIPEventListAPIView,EventDetailAPIView


urlpatterns = [
    path("", EventListAPIView.as_view(), name="event-list"),
    path("vip/", VIPEventListAPIView.as_view(), name="vip-event-list"),
    path("<int:pk>/", EventDetailAPIView.as_view(), name="event-detail"),
]