
from django.db import transaction
from django.utils import timezone

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Ticket
from .serializers import TicketSerializer
from .permissions import IsApprovedOrganiser

from django.core.exceptions import ValidationError
class MyTicketsAPIView(generics.ListAPIView):
    serializer_class = TicketSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Ticket.objects.filter(
            attendee=self.request.user
        ).select_related(
            "event",
            "order_item",
        ).order_by("-issued_at")


class VerifyTicketAPIView(APIView):
    permission_classes = [
        IsAuthenticated,
        IsApprovedOrganiser,
    ]

    def post(self, request):
        ticket_number = request.data.get("ticket_number")

        if not ticket_number:
            return Response(
                {"detail": "Ticket number is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        with transaction.atomic():
            try:
                ticket = Ticket.objects.select_for_update().select_related(
                    "event",
                    "attendee",
                    "order_item",
                ).get(ticket_number=ticket_number)
            except (Ticket.DoesNotExist, ValueError, ValidationError):
                return Response(
                    {"valid": False, "detail": "Ticket not found."},
                    status=status.HTTP_404_NOT_FOUND,
                )

            if ticket.event.organiser_id != request.user.id:
                return Response(
                    {
                        "valid": False,
                        "detail": "You cannot verify tickets for this event.",
                    },
                    status=status.HTTP_403_FORBIDDEN,
                )

            if ticket.status == Ticket.Status.CANCELLED:
                return Response({
                    "valid": False,
                    "detail": "This ticket has been cancelled.",
                })

            if ticket.status == Ticket.Status.USED:
                return Response({
                    "valid": False,
                    "detail": "This ticket has already been used.",
                })

            if ticket.order_item.order.status != "CONFIRMED":
                return Response({
                    "valid": False,
                    "detail": "The booking is not confirmed.",
                })

            ticket.status = Ticket.Status.USED
            ticket.used_at = timezone.now()
            ticket.save(update_fields=["status", "used_at"])

            return Response({
                "valid": True,
                "detail": "Ticket verified. Entry allowed.",
                "ticket": TicketSerializer(ticket).data,
            })
