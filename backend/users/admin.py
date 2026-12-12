
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):

    list_display = (
        "username",
        "email",
        "role",
        "is_vip",
        "is_staff",
        "is_superuser",
    )

    list_filter = (
        "role",
        "is_vip",
        "is_staff",
        "is_superuser",
    )

    fieldsets = UserAdmin.fieldsets + (
        ("EventSphere Information", {
            "fields": ("role", "is_vip"),
        }),
    )

    add_fieldsets = UserAdmin.add_fieldsets + (
        ("EventSphere Information", {
            "fields": ("role", "is_vip"),
        }),
    )
