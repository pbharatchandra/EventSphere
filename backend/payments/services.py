
from django.db import transaction

from orders.models import Order
from tickets.services import generate_order_tickets

from .models import Payment


@transaction.atomic
def confirm_payment(payment_id):
    payment = Payment.objects.select_for_update().get(
        id=payment_id
    )

    order = Order.objects.select_for_update().get(
        id=payment.order_id
    )

    if payment.status == Payment.Status.SUCCESS:
        if order.status == "CONFIRMED":
            return payment

        raise ValueError(
            "Payment and order statuses are inconsistent."
        )

    if payment.status != Payment.Status.PENDING:
        raise ValueError(
            "Only pending payments can be confirmed."
        )

    if order.status != "PENDING":
        raise ValueError(
            "Only pending orders can be confirmed."
        )

    if payment.amount != order.total_amount:
        raise ValueError(
            "Payment amount does not match the order total."
        )

    # Update the order first so ticket generation
    # can validate its confirmed status.
    order.status = "CONFIRMED"
    order.save(update_fields=["status"])

    # Generate every ticket inside this transaction.
    generate_order_tickets(order)

    payment.status = Payment.Status.SUCCESS
    payment.save(update_fields=["status", "updated_at"])

    return payment


@transaction.atomic
def fail_payment(payment_id):
    payment = Payment.objects.select_for_update().get(
        id=payment_id
    )

    if payment.status != Payment.Status.PENDING:
        raise ValueError(
            "Only pending payments can be marked as failed."
        )

    payment.status = Payment.Status.FAILED
    payment.save(update_fields=["status", "updated_at"])

    return payment
