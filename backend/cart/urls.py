
from django.urls import path

from .views import (
    CartListAPIView,
    CartAddAPIView,
    CartItemUpdateAPIView,
    CartItemDeleteAPIView,
)

urlpatterns = [
    path("", CartListAPIView.as_view(), name="cart-list"),
    path("add/", CartAddAPIView.as_view(), name="cart-add"),
    path(
        "<int:pk>/",
        CartItemUpdateAPIView.as_view(),
        name="cart-update",
    ),
    path(
        "<int:pk>/remove/",
        CartItemDeleteAPIView.as_view(),
        name="cart-remove",
    ),
]
