
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import OrganiserApplication
from .serializers import (
    OrganiserApplicationSerializer,
    OrganiserEventSerializer,
)

from events.models import Event
from orders.models import Order, OrderItem
from orders.serializers import OrganiserOrderSerializer
from .permissions import IsOrganiser


from decimal import Decimal

from django.db.models import Sum
from django.utils import timezone

from rest_framework.views import APIView
from rest_framework.response import Response
class OrganiserApplicationCreateAPIView(generics.CreateAPIView):
    serializer_class = OrganiserApplicationSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class OrganiserEventListCreateAPIView(generics.ListCreateAPIView):
    serializer_class = OrganiserEventSerializer
    permission_classes = [IsAuthenticated, IsOrganiser]

    def get_queryset(self):
        return Event.objects.filter(
            organiser=self.request.user
        ).order_by("-created_at")

    def perform_create(self, serializer):
        serializer.save(organiser=self.request.user)


class OrganiserEventDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = OrganiserEventSerializer
    permission_classes = [IsAuthenticated, IsOrganiser]

    def get_queryset(self):
        return Event.objects.filter(
            organiser=self.request.user
        )


class OrganiserOrderListAPIView(generics.ListAPIView):
    serializer_class = OrganiserOrderSerializer
    permission_classes = [IsAuthenticated, IsOrganiser]

    def get_queryset(self):
        return (
            Order.objects.filter(
                items__event__organiser=self.request.user
            )
            .distinct()
            .prefetch_related("items__event")
            .order_by("-created_at")
        )

class OrganiserDashboardAPIView(APIView):
    permission_classes = [IsAuthenticated, IsOrganiser]

    def get(self, request):
        organiser = request.user
        now = timezone.now()

        events = Event.objects.filter(organiser=organiser)

        upcoming_events = events.filter(
            is_active=True,
            event_date__gte=now,
        ).order_by("event_date")

        order_items = OrderItem.objects.filter(
            event__organiser=organiser
        ).select_related("event", "order")

        sales_summary = order_items.aggregate(
            tickets_sold=Sum("quantity")
        )

        tickets_sold = sales_summary["tickets_sold"] or 0

        total_order_value = sum(
            (
                item.unit_price * item.quantity
                for item in order_items
            ),
            Decimal("0.00"),
        )

        total_orders = (
            Order.objects.filter(
                items__event__organiser=organiser
            )
            .distinct()
            .count()
        )

        event_sales = {}

        for item in order_items:
            event_id = item.event_id

            if event_id not in event_sales:
                event_sales[event_id] = {
                    "event_id": event_id,
                    "event_title": item.event.title,
                    "tickets_sold": 0,
                    "order_value": Decimal("0.00"),
                }

            event_sales[event_id]["tickets_sold"] += item.quantity
            event_sales[event_id]["order_value"] += (
                item.unit_price * item.quantity
            )

        recent_orders = (
            Order.objects.filter(
                items__event__organiser=organiser
            )
            .distinct()
            .prefetch_related("items__event")
            .order_by("-created_at")[:5]
        )

        upcoming_events_data = upcoming_events[:5]

        return Response({
            "summary": {
                "total_events": events.count(),
                "active_events": events.filter(is_active=True).count(),
                "upcoming_events": upcoming_events.count(),
                "tickets_sold": tickets_sold,
                "total_orders": total_orders,
                "total_order_value": total_order_value,
            },
            "event_sales": list(event_sales.values()),
            "recent_orders": OrganiserOrderSerializer(
                recent_orders,
                many=True,
                context={"request": request},
            ).data,
            "upcoming_events": OrganiserEventSerializer(
                upcoming_events_data,
                many=True,
            ).data,
        })
class OrganiserApplicationStatusAPIView(generics.RetrieveAPIView):
    serializer_class = OrganiserApplicationSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        try:
            return OrganiserApplication.objects.get(user=self.request.user)
        except OrganiserApplication.DoesNotExist:
            from rest_framework.exceptions import NotFound
            raise NotFound("You have not submitted an organiser application.")