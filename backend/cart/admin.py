from django.contrib import admin
from .models import CartItem


@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "event", "quantity", "added_at")
    search_fields = ("user__username", "event__title")