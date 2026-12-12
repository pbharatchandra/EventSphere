
from django.conf import settings
from django.db import models


class Order(models.Model):

    class Status(models.TextChoices):
        PENDING = "PENDING", "Pending"
        CONFIRMED = "CONFIRMED", "Confirmed"
        CANCELLED = "CANCELLED", "Cancelled"

    class PaymentMethod(models.TextChoices):
        CARD = "CARD", "Card"
        UPI = "UPI", "UPI"
        NETBANKING = "NETBANKING", "Net Banking"

    class TicketFormat(models.TextChoices):
        E_TICKET = "E_TICKET", "E-Ticket"
        PHYSICAL = "PHYSICAL", "Physical Ticket"

    user = models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.PROTECT,related_name="orders",)
    total_amount = models.DecimalField(max_digits=12,decimal_places=2,)
    status = models.CharField(max_length=20,choices=Status.choices,default=Status.PENDING,)
    payment_method = models.CharField(max_length=20,choices=PaymentMethod.choices,)
    ticket_format = models.CharField(max_length=20,choices=TicketFormat.choices,)

    delivery_address = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order #{self.id} - {self.user.username}"


class OrderItem(models.Model):

    order = models.ForeignKey(Order,on_delete=models.CASCADE,related_name="items",)
    event = models.ForeignKey("events.Event",on_delete=models.PROTECT,related_name="order_items",)
    quantity = models.PositiveIntegerField()
    # Preserve the ticket price at the time of purchase.
    unit_price = models.DecimalField(max_digits=10,decimal_places=2,)
    def __str__(self):
        return f"{self.event.title} x {self.quantity}"

    @property
    def subtotal(self):
        return self.unit_price * self.quantity
