
from django.contrib.auth import get_user_model
from django.db import transaction
from django.utils import timezone

from .models import OrganiserApplication, OrganiserProfile

User = get_user_model()


@transaction.atomic
def approve_application(application_id):
    application = (
        OrganiserApplication.objects
        .select_for_update()
        .get(pk=application_id)
    )

    if application.status != OrganiserApplication.Status.PENDING:
        return False

    user = User.objects.select_for_update().get(
        pk=application.user_id
    )

    # Create or update the organiser profile.
    OrganiserProfile.objects.update_or_create(
        user=user,
        defaults={
            "organisation_name": application.organisation_name,
            "description": application.description,
            "contact_email": application.contact_email,
            "contact_phone": application.contact_phone,
            "website": application.website,
        },
    )

    # Promote the user.
    user.role = User.Role.ORGANISER
    user.save(update_fields=["role"])

    # Mark the application approved.
    application.status = OrganiserApplication.Status.APPROVED
    application.reviewed_at = timezone.now()
    application.save(
        update_fields=["status", "reviewed_at"]
    )

    return True


@transaction.atomic
def reject_application(application_id):
    application = (
        OrganiserApplication.objects
        .select_for_update()
        .get(pk=application_id)
    )

    if application.status != OrganiserApplication.Status.PENDING:
        return False

    application.status = OrganiserApplication.Status.REJECTED
    application.reviewed_at = timezone.now()
    application.save(
        update_fields=["status", "reviewed_at"]
    )

    return True
