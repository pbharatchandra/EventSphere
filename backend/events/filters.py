
import django_filters
from .models import Event


class EventFilter(django_filters.FilterSet):

    category = django_filters.CharFilter(
        field_name="category",
        lookup_expr="iexact",
    )

    venue = django_filters.CharFilter(
        field_name="venue",
        lookup_expr="icontains",
    )

    min_price = django_filters.NumberFilter(
        field_name="ticket_price",
        lookup_expr="gte",
    )

    max_price = django_filters.NumberFilter(
        field_name="ticket_price",
        lookup_expr="lte",
    )

    min_rating = django_filters.NumberFilter(
        field_name="average_rating",
        lookup_expr="gte",
    )

    class Meta:
        model = Event
        fields = [
            "category",
            "venue",
            "min_price",
            "max_price",
            "min_rating",
        ]
