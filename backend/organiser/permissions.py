from rest_framework.permissions import BasePermission


class IsOrganiser(BasePermission):
    message = "Only approved organisers can access this resource."

    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role == "ORGANISER"
            and hasattr(request.user, "organiser_profile")
        )