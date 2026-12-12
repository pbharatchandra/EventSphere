from django.contrib import admin
from .models import OrganiserProfile


@admin.register(OrganiserProfile)
class OrganiserProfileAdmin(admin.ModelAdmin):
    list_display = (
        "organisation_name",
        "user",
        "contact_email",
        "contact_phone",
    )
    search_fields = ("organisation_name", "user__username")