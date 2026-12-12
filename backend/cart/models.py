
from django.conf import settings
from django.db import models


class CartItem(models.Model):

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="cart_items",
    )

    event = models.ForeignKey(
        "events.Event",
        on_delete=models.CASCADE,
        related_name="cart_items",
    )

    quantity = models.PositiveIntegerField(default=1)

    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user", "event"],
                name="unique_event_per_user_cart",
            )
        ]

    def __str__(self):
        return f"{self.user.username} - {self.event.title}"

    @property
    def subtotal(self):
        return self.event.ticket_price * self.quantity
