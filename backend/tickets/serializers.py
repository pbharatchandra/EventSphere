
from rest_framework import serializers

from .models import Ticket


class TicketSerializer(serializers.ModelSerializer):

    event_title = serializers.CharField(
        source="event.title",
        read_only=True,
    )

    event_venue = serializers.CharField(
        source="event.venue",
        read_only=True,
    )

    event_date = serializers.DateTimeField(
        source="event.event_date",
        read_only=True,
    )

    order_id = serializers.IntegerField(
        source="order_item.order_id",
        read_only=True,
    )

    attendee_username = serializers.CharField(
        source="attendee.username",
        read_only=True,
    )

    class Meta:
        model = Ticket
        fields = [
            "id",
            "ticket_number",
            "order_id",
            "event",
            "event_title",
            "event_venue",
            "event_date",
            "attendee_username",
            "sequence",
            "status",
            "issued_at",
        ]
        read_only_fields = fields
