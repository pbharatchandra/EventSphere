
from django.contrib import admin, messages

from .models import Payment
from .services import confirm_payment, fail_payment


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "order",
        "amount",
        "payment_method",
        "status",
        "provider",
        "created_at",
    )

    list_filter = ("status", "payment_method", "provider")
    search_fields = (
        "order__id",
        "order__user__username",
        "transaction_reference",
    )

    readonly_fields = (
        "order",
        "amount",
        "payment_method",
        "transaction_reference",
        "provider",
        "created_at",
        "updated_at",
        "status",
    )

    actions = [
        "mark_successful",
        "mark_failed",
    ]

    def has_add_permission(self, request):
        return False

    @admin.action(description="Confirm selected payments")
    def mark_successful(self, request, queryset):
        success_count = 0
        errors = []

        for payment in queryset:
            try:
                confirm_payment(payment.id)
                success_count += 1
            except Exception as exc:
                errors.append(
                    f"Payment #{payment.id}: {exc}"
                )

        self.message_user(
            request,
            f"{success_count} payment(s) successfully confirmed.",
            messages.SUCCESS,
        )

        for error in errors:
            self.message_user(request, error, messages.ERROR)

    @admin.action(description="Mark selected payments as failed")
    def mark_failed(self, request, queryset):
        success_count = 0
        errors = []

        for payment in queryset:
            try:
                fail_payment(payment.id)
                success_count += 1
            except Exception as exc:
                errors.append(
                    f"Payment #{payment.id}: {exc}"
                )

        self.message_user(
            request,
            f"{success_count} payment(s) marked as failed.",
            messages.SUCCESS,
        )

        for error in errors:
            self.message_user(request, error, messages.ERROR)
