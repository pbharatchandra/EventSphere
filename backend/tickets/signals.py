
from django.db import transaction
from django.db.models.signals import post_save
from django.dispatch import receiver

from orders.models import Order
from .services import generate_order_tickets, cancel_order_tickets


@receiver(post_save, sender=Order)
def sync_order_tickets(sender, instance, **kwargs):

    if instance.status == "CONFIRMED":
        transaction.on_commit(
            lambda: generate_order_tickets(instance)
        )

    elif instance.status == "CANCELLED":
        transaction.on_commit(
            lambda: cancel_order_tickets(instance)
        )
