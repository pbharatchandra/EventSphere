# from django.contrib import admin, messages
# from django.contrib.auth import get_user_model
# from django.utils import timezone

# from .models import OrganiserProfile, OrganiserApplication


# User = get_user_model()

# @admin.register(OrganiserProfile)
# class OrganiserProfileAdmin(admin.ModelAdmin):
#     list_display = (
#         "organisation_name",
#         "user",
#         "contact_email",
#         "contact_phone",
#     )
#     search_fields = ("organisation_name", "user__username")


# @admin.register(OrganiserApplication)
# class OrganiserApplicationAdmin(admin.ModelAdmin):

#     list_display = (
#         "organisation_name",
#         "user",
#         "contact_email",
#         "status",
#         "submitted_at",
#     )

#     list_filter = ("status", "submitted_at")

#     search_fields = (
#         "organisation_name",
#         "user__username",
#         "contact_email",
#     )

#     readonly_fields = ("status", "submitted_at", "reviewed_at")

#     actions = ["approve_applications", "reject_applications"]

#     @admin.action(description="Approve selected applications")
#     def approve_applications(self, request, queryset):

#         approved_count = 0

#         for application in queryset.filter(
#             status=OrganiserApplication.Status.PENDING
#         ):
#             OrganiserProfile.objects.update_or_create(
#                 user=application.user,
#                 defaults={
#                     "organisation_name": application.organisation_name,
#                     "description": application.description,
#                     "contact_email": application.contact_email,
#                     "contact_phone": application.contact_phone,
#                     "website": application.website,
#                 },
#             )

#             application.user.role = User.Role.ORGANISER
#             application.user.save(update_fields=["role"])

#             application.status = OrganiserApplication.Status.APPROVED
#             application.reviewed_at = timezone.now()
#             application.save(update_fields=["status", "reviewed_at"])

#             approved_count += 1

#         self.message_user(
#             request,
#             f"{approved_count} application(s) approved.",
#             messages.SUCCESS,
#         )

#     @admin.action(description="Reject selected applications")
#     def reject_applications(self, request, queryset):

#         rejected_count = queryset.filter(
#             status=OrganiserApplication.Status.PENDING
#         ).update(
#             status=OrganiserApplication.Status.REJECTED,
#             reviewed_at=timezone.now(),
#         )

#         self.message_user(
#             request,
#             f"{rejected_count} application(s) rejected.",
#             messages.SUCCESS,
#         )
from django.contrib import admin, messages
from django.contrib.auth import get_user_model
from django.utils import timezone

from .models import OrganiserProfile, OrganiserApplication

User = get_user_model()


@admin.register(OrganiserProfile)
class OrganiserProfileAdmin(admin.ModelAdmin):
    list_display = (
        "organisation_name",
        "user",
        "contact_email",
        "contact_phone",
    )

    search_fields = ("organisation_name", "user__username")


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

    readonly_fields = ("submitted_at", "reviewed_at")

    actions = ["approve_applications", "reject_applications"]

    @admin.action(description="Approve selected applications")
    def approve_applications(self, request, queryset):

        approved_count = 0

        for application in queryset.filter(
            status=OrganiserApplication.Status.PENDING
        ):
            OrganiserProfile.objects.update_or_create(
                user=application.user,
                defaults={
                    "organisation_name": application.organisation_name,
                    "description": application.description,
                    "contact_email": application.contact_email,
                    "contact_phone": application.contact_phone,
                    "website": application.website,
                },
            )

            application.user.role = User.Role.ORGANISER
            application.user.save(update_fields=["role"])

            application.status = OrganiserApplication.Status.APPROVED
            application.reviewed_at = timezone.now()

            application.save(
                update_fields=["status", "reviewed_at"]
            )

            approved_count += 1

        self.message_user(
            request,
            f"{approved_count} application(s) approved.",
            messages.SUCCESS,
        )

    @admin.action(description="Reject selected applications")
    def reject_applications(self, request, queryset):

        rejected_count = queryset.filter(
            status=OrganiserApplication.Status.PENDING
        ).update(
            status=OrganiserApplication.Status.REJECTED,
            reviewed_at=timezone.now(),
        )

        self.message_user(
            request,
            f"{rejected_count} application(s) rejected.",
            messages.SUCCESS,
        )