
from django.urls import path

from .views import MyTicketsAPIView, VerifyTicketAPIView

urlpatterns = [
    path("my/", MyTicketsAPIView.as_view(), name="my-tickets"),
    path("verify/", VerifyTicketAPIView.as_view(), name="verify-ticket"),
]
