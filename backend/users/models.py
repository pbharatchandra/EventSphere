from django.db import models

# Create your models here.
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):

    class Role(models.TextChoices):
        ATTENDEE = "ATTENDEE", "Attendee"
        ORGANISER = "ORGANISER", "Organiser"

    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.ATTENDEE,
    )

    is_vip = models.BooleanField(default=False)

    def __str__(self):
        return self.username
