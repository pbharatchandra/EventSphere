
from django.contrib import admin
from .models import Event


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):

    list_display = (
        "title",
        "category",
        "venue",
        "event_date",
        "ticket_price",
        "available_tickets",
        "is_vip_pass",
        "is_active",
    )

    list_filter = (
        "category",
        "is_vip_pass",
        "is_active",
    )

    search_fields = (
        "title",
        "venue",
    )

    ordering = ("event_date",)
