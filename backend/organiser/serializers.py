from rest_framework import serializers
from .models import OrganiserApplication
from events.models import Event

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

class OrganiserEventSerializer(serializers.ModelSerializer):

    class Meta:
        model = Event
        fields = [
            "id",
            "title",
            "description",
            "category",
            "venue",
            "event_date",
            "ticket_price",
            "available_tickets",
            "image",
            "average_rating",
            "is_vip_pass",
            "is_active",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "average_rating",
            "created_at",
            "updated_at",
        ]