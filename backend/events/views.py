
from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAuthenticated

from .models import Event
from .serializers import EventSerializer
from .filters import EventFilter
from .permissions import IsVIPMember

from .permissions import IsEventAccessible


class EventListAPIView(generics.ListAPIView):

    serializer_class = EventSerializer
    permission_classes = [AllowAny]

    queryset = Event.objects.filter(
        is_active=True,
        is_vip_pass=False,
    ).select_related("organiser").order_by("event_date")

    filterset_class = EventFilter

    search_fields = [
        "title",
        "description",
        "venue",
    ]

    ordering_fields = [
        "event_date",
        "ticket_price",
        "average_rating",
        "created_at",
    ]

    ordering = ["event_date"]


class VIPEventListAPIView(generics.ListAPIView):

    serializer_class = EventSerializer

    permission_classes = [
        IsAuthenticated,
        IsVIPMember,
    ]

    queryset = Event.objects.filter(
        is_active=True,
        is_vip_pass=True,
    ).select_related("organiser").order_by("event_date")

    filterset_class = EventFilter

    search_fields = [
        "title",
        "description",
        "venue",
    ]

    ordering_fields = [
        "event_date",
        "ticket_price",
        "average_rating",
        "created_at",
    ]

    ordering = ["event_date"]
class EventDetailAPIView(generics.RetrieveAPIView):
    serializer_class = EventSerializer
    permission_classes = [AllowAny, IsEventAccessible]

    queryset = (
        Event.objects
        .filter(is_active=True)
        .select_related("organiser")
    )