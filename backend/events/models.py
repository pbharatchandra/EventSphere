
from django.conf import settings
from django.db import models


class Event(models.Model):

    class Category(models.TextChoices):
        MUSIC = "MUSIC", "Music"
        TECHNOLOGY = "TECHNOLOGY", "Technology"
        BUSINESS = "BUSINESS", "Business"
        SPORTS = "SPORTS", "Sports"
        ARTS = "ARTS", "Arts"
        FOOD = "FOOD", "Food"
        OTHER = "OTHER", "Other"

    organiser = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="events",
    )

    title = models.CharField(max_length=200)
    description = models.TextField()

    category = models.CharField(
        max_length=20,
        choices=Category.choices,
        default=Category.OTHER,
    )

    venue = models.CharField(max_length=255)
    event_date = models.DateTimeField()

    ticket_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
    )

    available_tickets = models.PositiveIntegerField(default=0)

    image = models.URLField(blank=True)

    average_rating = models.DecimalField(
        max_digits=3,
        decimal_places=2,
        default=0.00,
    )

    is_vip_pass = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

    class Meta:
        ordering = ["event_date"]
