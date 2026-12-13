
from decimal import Decimal

from django.db import transaction
from django.shortcuts import get_object_or_404

from rest_framework import generics, serializers, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from cart.models import CartItem
from events.models import Event

from .models import Order, OrderItem
from .serializers import CheckoutSerializer, OrderSerializer
from payments.models import Payment

class CheckoutAPIView(APIView):
    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request):
        checkout_serializer = CheckoutSerializer(data=request.data)
        checkout_serializer.is_valid(raise_exception=True)
        checkout_data = checkout_serializer.validated_data

        cart_items = list(
            CartItem.objects.select_for_update()
            .filter(user=request.user)
            .order_by("id")
        )

        if not cart_items:
            raise serializers.ValidationError({
                "error": "Your cart is empty."
            })

        event_ids = [item.event_id for item in cart_items]

        locked_events = list(
            Event.objects.select_for_update()
            .filter(id__in=event_ids)
            .order_by("id")
        )
        events_by_id = {event.id: event for event in locked_events}

        total_amount = Decimal("0.00")

        for item in cart_items:
            event = events_by_id.get(item.event_id)

            if event is None or not event.is_active:
                raise serializers.ValidationError({
                    "error": f"Event {item.event_id} is unavailable."
                })

            if item.quantity > event.available_tickets:
                raise serializers.ValidationError({
                    "error": (
                        f"Not enough tickets available for "
                        f"{event.title}."
                    )
                })

            total_amount += event.ticket_price * item.quantity

        order = Order.objects.create(
            user=request.user,
            total_amount=total_amount,
            status=Order.Status.PENDING,
            payment_method=checkout_data["payment_method"],
            ticket_format=checkout_data["ticket_format"],
            delivery_address=checkout_data.get("delivery_address", ""),
        )

        order_items = []

        for item in cart_items:
            event = events_by_id[item.event_id]

            order_items.append(
                OrderItem(
                    order=order,
                    event=event,
                    quantity=item.quantity,
                    unit_price=event.ticket_price,
                )
            )

            event.available_tickets -= item.quantity
            event.save(update_fields=["available_tickets"])

        OrderItem.objects.bulk_create(order_items)

        CartItem.objects.filter(
            id__in=[item.id for item in cart_items],
            user=request.user,
        ).delete()

        order = Order.objects.prefetch_related(
            "items__event"
        ).get(pk=order.pk)
        
        Payment.objects.get_or_create(
            order=order,
            defaults={
                "amount": order.total_amount,
                "payment_method": order.payment_method,
                "status": Payment.Status.PENDING,
                "provider": "DEMO",
            },
        )
        return Response(
            OrderSerializer(order).data,
            status=status.HTTP_201_CREATED,
        )


class OrderListAPIView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            Order.objects.filter(user=self.request.user)
            .prefetch_related("items__event")
            .order_by("-created_at")
        )


class OrderDetailAPIView(generics.RetrieveAPIView):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            Order.objects.filter(user=self.request.user)
            .prefetch_related("items__event")
        )
