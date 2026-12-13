
from rest_framework.permissions import BasePermission


class IsApprovedOrganiser(BasePermission):
    message = "Only approved organisers can verify tickets."

    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role == "ORGANISER"
            and hasattr(request.user, "organiser_profile")
        )
