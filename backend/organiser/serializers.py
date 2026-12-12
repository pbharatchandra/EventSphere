from rest_framework import serializers
from .models import OrganiserApplication


class OrganiserApplicationSerializer(serializers.ModelSerializer):

    class Meta:
        model = OrganiserApplication
        fields = [
            "id",
            "organisation_name",
            "description",
            "contact_email",
            "contact_phone",
            "website",
            "status",
            "submitted_at",
        ]

        read_only_fields = [
            "id",
            "status",
            "submitted_at",
        ]