
from django.db import transaction

from .models import Ticket


@transaction.atomic
def generate_order_tickets(order):
    if order.status != "CONFIRMED":
        raise ValueError("Only confirmed orders can receive tickets.")

    for item in order.items.select_related(
        "event", "order"
    ).all():

        for sequence in range(1, item.quantity + 1):
            ticket, created = Ticket.objects.get_or_create(
                order_item=item,
                sequence=sequence,
                defaults={
                    "attendee": order.user,
                    "event": item.event,
                    "status": Ticket.Status.VALID,
                },
            )

            # Allow a previously cancelled ticket to be restored
            # if an order is legitimately reconfirmed.
            if not created and ticket.status == Ticket.Status.CANCELLED:
                ticket.status = Ticket.Status.VALID
                ticket.used_at = None
                ticket.save(update_fields=["status", "used_at"])


@transaction.atomic
def cancel_order_tickets(order):
    Ticket.objects.filter(
        order_item__order=order
    ).exclude(
        status=Ticket.Status.CANCELLED
    ).update(
        status=Ticket.Status.CANCELLED,
    )
