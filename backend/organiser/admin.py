
from django.contrib import admin, messages

from .models import OrganiserProfile, OrganiserApplication
from .services import approve_application, reject_application


@admin.register(OrganiserProfile)
class OrganiserProfileAdmin(admin.ModelAdmin):
    list_display = (
        "organisation_name",
        "user",
        "contact_email",
        "contact_phone",
    )

    search_fields = (
        "organisation_name",
        "user__username",
    )


@admin.register(OrganiserApplication)
class OrganiserApplicationAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "organisation_name",
        "user",
        "contact_email",
        "status",
        "submitted_at",
    )

    list_filter = ("status", "submitted_at")

    search_fields = (
        "organisation_name",
        "user__username",
        "contact_email",
    )

    ordering = ("-submitted_at",)

    list_per_page = 20

    # Admins must use the approval/rejection actions.
    # They cannot directly change application status.
    readonly_fields = (
        "submitted_at",
        "reviewed_at",
        "status",
        "user",
    )

    actions = [
        "approve_applications",
        "reject_applications",
    ]

    @admin.action(description="Approve selected applications")
    def approve_applications(self, request, queryset):

        approved_count = 0
        skipped_count = 0

        application_ids = list(
            queryset.values_list("id", flat=True)
        )

        for application_id in application_ids:
            if approve_application(application_id):
                approved_count += 1
            else:
                skipped_count += 1

        self.message_user(
            request,
            f"{approved_count} application(s) approved. "
            f"{skipped_count} skipped.",
            messages.SUCCESS,
        )

    @admin.action(description="Reject selected applications")
    def reject_applications(self, request, queryset):

        rejected_count = 0
        skipped_count = 0

        application_ids = list(
            queryset.values_list("id", flat=True)
        )

        for application_id in application_ids:
            if reject_application(application_id):
                rejected_count += 1
            else:
                skipped_count += 1

        self.message_user(
            request,
            f"{rejected_count} application(s) rejected. "
            f"{skipped_count} skipped.",
            messages.SUCCESS,
        )
