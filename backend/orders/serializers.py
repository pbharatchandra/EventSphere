
from rest_framework import serializers

from .models import Order, OrderItem


class CheckoutSerializer(serializers.Serializer):
    payment_method = serializers.ChoiceField(
        choices=Order.PaymentMethod.choices
    )
    ticket_format = serializers.ChoiceField(
        choices=Order.TicketFormat.choices
    )
    delivery_address = serializers.CharField(
        required=False,
        allow_blank=True
    )


class OrderItemSerializer(serializers.ModelSerializer):
    event_title = serializers.CharField(
        source="event.title",
        read_only=True
    )
    event_venue = serializers.CharField(
        source="event.venue",
        read_only=True
    )
    subtotal = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        read_only=True
    )

    class Meta:
        model = OrderItem
        fields = [
            "id",
            "event",
            "event_title",
            "event_venue",
            "quantity",
            "unit_price",
            "subtotal",
        ]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "total_amount",
            "status",
            "payment_method",
            "ticket_format",
            "delivery_address",
            "created_at",
            "items",
        ]

from decimal import Decimal


class OrganiserOrderSerializer(serializers.ModelSerializer):
    customer = serializers.CharField(
        source="user.username",
        read_only=True
    )
    items = serializers.SerializerMethodField()
    organiser_total = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = [
            "id",
            "customer",
            "status",
            "created_at",
            "organiser_total",
            "items",
        ]

    def get_items(self, obj):
        organiser = self.context["request"].user

        own_items = obj.items.filter(
            event__organiser=organiser
        ).select_related("event")

        return OrderItemSerializer(
            own_items,
            many=True
        ).data

    def get_organiser_total(self, obj):
        organiser = self.context["request"].user

        own_items = obj.items.filter(
            event__organiser=organiser
        ).select_related("event")

        total = sum(
            (
                item.unit_price * item.quantity
                for item in own_items
            ),
            Decimal("0.00"),
        )

        return total
