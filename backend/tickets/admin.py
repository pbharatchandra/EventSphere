
from django.contrib import admin

from .models import Ticket


@admin.register(Ticket)
class TicketAdmin(admin.ModelAdmin):
    list_display = (
        "ticket_number",
        "event",
        "attendee",
        "sequence",
        "status",
        "issued_at",
        "used_at",
    )

    list_filter = ("status", "issued_at")
    search_fields = (
        "ticket_number",
        "attendee__username",
        "event__title",
    )

    readonly_fields = (
        "ticket_number",
        "order_item",
        "attendee",
        "event",
        "sequence",
        "issued_at",
        "used_at",
    )

    def has_add_permission(self, request):
        return False
