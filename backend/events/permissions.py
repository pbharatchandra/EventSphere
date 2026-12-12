
from rest_framework.permissions import BasePermission


class IsVIPMember(BasePermission):
    message = "VIP membership is required to access these events."

    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.is_vip
        )
