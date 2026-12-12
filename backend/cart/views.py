
from decimal import Decimal

from django.shortcuts import get_object_or_404
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from events.models import Event
from .models import CartItem
from .serializers import CartItemSerializer


class CartListAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        items = CartItem.objects.filter(
            user=request.user
        ).select_related("event")

        serializer = CartItemSerializer(items, many=True)

        total = sum(
            (item.subtotal for item in items),
            Decimal("0.00"),
        )

        return Response({
            "items": serializer.data,
            "total_items": sum(item.quantity for item in items),
            "cart_total": total,
        })


class CartAddAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        event_id = request.data.get("event")
        quantity = request.data.get("quantity", 1)

        if not event_id:
            return Response(
                {"error": "Event ID is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            quantity = int(quantity)
        except (TypeError, ValueError):
            return Response(
                {"error": "Quantity must be a valid integer."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if quantity < 1:
            return Response(
                {"error": "Quantity must be at least 1."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        event = get_object_or_404(
            Event,
            id=event_id,
            is_active=True,
        )

        if event.available_tickets < quantity:
            return Response(
                {"error": "Not enough tickets available."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        cart_item, created = CartItem.objects.get_or_create(
            user=request.user,
            event=event,
            defaults={"quantity": quantity},
        )

        if not created:
            new_quantity = cart_item.quantity + quantity

            if new_quantity > event.available_tickets:
                return Response(
                    {"error": "Requested quantity exceeds available tickets."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            cart_item.quantity = new_quantity
            cart_item.save(update_fields=["quantity"])

        return Response(
            CartItemSerializer(cart_item).data,
            status=status.HTTP_201_CREATED if created else status.HTTP_200_OK,
        )


class CartItemUpdateAPIView(generics.UpdateAPIView):
    serializer_class = CartItemSerializer
    permission_classes = [IsAuthenticated]
    http_method_names = ["put", "patch", "head", "options"]

    def get_queryset(self):
        return CartItem.objects.filter(
            user=self.request.user
        ).select_related("event")


class CartItemDeleteAPIView(generics.DestroyAPIView):
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return CartItem.objects.filter(user=self.request.user)
