
from rest_framework import serializers
from .models import Event


class EventSerializer(serializers.ModelSerializer):

    organiser = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Event
        fields = [
            "id",
            "organiser",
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
        ]
