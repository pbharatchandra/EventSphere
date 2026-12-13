
from django.urls import path

from .views import MyPaymentListAPIView

urlpatterns = [
    path("my/", MyPaymentListAPIView.as_view(), name="my-payments"),
]
