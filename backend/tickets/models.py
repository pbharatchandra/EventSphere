
import uuid

from django.conf import settings
from django.db import models


class Ticket(models.Model):

    class Status(models.TextChoices):
        VALID = "VALID", "Valid"
        USED = "USED", "Used"
        CANCELLED = "CANCELLED", "Cancelled"

    order_item = models.ForeignKey(
        "orders.OrderItem",
        on_delete=models.PROTECT,
        related_name="tickets",
    )

    attendee = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="tickets",
    )

    event = models.ForeignKey(
        "events.Event",
        on_delete=models.PROTECT,
        related_name="tickets",
    )

    ticket_number = models.UUIDField(
        default=uuid.uuid4,
        unique=True,
        editable=False,
    )

    sequence = models.PositiveIntegerField()

    status = models.CharField(
        max_length=15,
        choices=Status.choices,
        default=Status.VALID,
    )

    issued_at = models.DateTimeField(auto_now_add=True)
    used_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-issued_at"]
        constraints = [
            models.UniqueConstraint(
                fields=["order_item", "sequence"],
                name="unique_ticket_sequence_per_order_item",
            )
        ]

    def __str__(self):
        return f"Ticket {self.ticket_number} - {self.event.title}"
