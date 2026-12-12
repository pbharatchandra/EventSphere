
from django.conf import settings
from django.db import models


class OrganiserProfile(models.Model):

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="organiser_profile",
    )

    organisation_name = models.CharField(max_length=200)

    description = models.TextField(blank=True)

    contact_email = models.EmailField(blank=True,)

    contact_phone = models.CharField(
        max_length=20,
        blank=True,
    )

    website = models.URLField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.organisation_name
