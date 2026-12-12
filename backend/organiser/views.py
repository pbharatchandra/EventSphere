from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import OrganiserApplication
from .serializers import OrganiserApplicationSerializer


class OrganiserApplicationCreateAPIView(generics.CreateAPIView):
    serializer_class = OrganiserApplicationSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)