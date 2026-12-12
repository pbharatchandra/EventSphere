
from rest_framework import serializers
from .models import CartItem


class CartItemSerializer(serializers.ModelSerializer):
    event_title = serializers.CharField(source="event.title", read_only=True)
    event_venue = serializers.CharField(source="event.venue", read_only=True)
    ticket_price = serializers.DecimalField(
        source="event.ticket_price",
        max_digits=10,
        decimal_places=2,
        read_only=True,
    )
    subtotal = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        read_only=True,
    )

    class Meta:
        model = CartItem
        fields = [
            "id",
            "event",
            "event_title",
            "event_venue",
            "ticket_price",
            "quantity",
            "subtotal",
            "added_at",
        ]
        read_only_fields = ["id", "added_at"]

    def validate_quantity(self, value):
        if value < 1:
            raise serializers.ValidationError(
                "Quantity must be at least 1."
            )

        event = self.instance.event if self.instance else None

        if event and value > event.available_tickets:
            raise serializers.ValidationError(
                "Requested quantity exceeds available tickets."
            )

        return value
