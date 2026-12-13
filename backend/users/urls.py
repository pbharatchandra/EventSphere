from django.urls import path
from .views import UserRegistrationAPIView,UserRegistrationAPIView, UserProfileAPIView

urlpatterns = [
    path("register/", UserRegistrationAPIView.as_view(), name="user-register"),
    path("register/", UserRegistrationAPIView.as_view(), name="register"),
    path("profile/", UserProfileAPIView.as_view(), name="profile"),
]