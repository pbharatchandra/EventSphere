
from rest_framework.permissions import BasePermission


class IsVIPMember(BasePermission):
    message = "VIP membership is required to access these events."

    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.is_vip
        )
from rest_framework.permissions import BasePermission


class IsEventAccessible(BasePermission):
    message = "This event is available to VIP members only."

    def has_object_permission(self, request, view, obj):
        if obj.is_vip_pass:
            return (
                request.user.is_authenticated
                and request.user.is_vip
            )

        return True