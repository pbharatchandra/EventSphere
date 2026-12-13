from rest_framework import generics
from rest_framework.permissions import AllowAny,IsAuthenticated

from .serializers import UserRegistrationSerializer,UserProfileSerializer


from .models import User


class UserRegistrationAPIView(generics.CreateAPIView):
    serializer_class = UserRegistrationSerializer
    permission_classes = [AllowAny]
class UserProfileAPIView(generics.RetrieveUpdateAPIView):
    serializer_class = UserProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user