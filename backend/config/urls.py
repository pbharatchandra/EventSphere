from django.contrib import admin
from django.urls import path, include

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path("admin/", admin.site.urls),

    # Event APIs
    path("api/events/", include("events.urls")),

    # User APIs
    path("api/users/", include("users.urls")),

    # Organiser APIs
    path("api/organiser/", include("organiser.urls")),

    # JWT authentication
    path("api/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("api/cart/", include("cart.urls")),
    path("api/orders/", include("orders.urls")),
    path("api/tickets/", include("tickets.urls")),
    path("api/payments/", include("payments.urls")),
]