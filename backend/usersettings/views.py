from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from common.api_utils import error_response, get_request_data_dict
from common.auth_utils import get_authorized_user

from .constants import (
    ALLOWED_TOOLS,
    ERROR_INVALID_DEFAULT_TOOL,
    ERROR_INVALID_JSON,
    ERROR_NAME_REQUIRED,
    ERROR_UNAUTHORIZED,
)
from .utils import get_or_create_user_settings, serialize_user_settings


@api_view(['GET'])
@permission_classes([AllowAny])
def profile_settings(request):
    user = get_authorized_user(request)
    if user is None:
        return error_response(ERROR_UNAUTHORIZED, status.HTTP_401_UNAUTHORIZED)

    settings = get_or_create_user_settings(user)
    return Response(serialize_user_settings(user, settings))


@api_view(['PUT'])
@permission_classes([AllowAny])
def update_profile_settings(request):
    user = get_authorized_user(request)
    if user is None:
        return error_response(ERROR_UNAUTHORIZED, status.HTTP_401_UNAUTHORIZED)

    data = get_request_data_dict(request.data)
    if data is None:
        return error_response(ERROR_INVALID_JSON, status.HTTP_400_BAD_REQUEST)

    name = (data.get('name') or '').strip()
    if not name:
        return error_response(ERROR_NAME_REQUIRED, status.HTTP_400_BAD_REQUEST)

    default_tool = (data.get('defaultTool') or '').strip().lower()
    if default_tool not in ALLOWED_TOOLS:
        return error_response(ERROR_INVALID_DEFAULT_TOOL, status.HTTP_400_BAD_REQUEST)

    settings = get_or_create_user_settings(user)
    settings.workspace_name = (data.get('workspaceName') or 'My Workspace').strip() or 'My Workspace'
    settings.default_tool = default_tool
    settings.email_notifications = bool(data.get('emailNotifications'))
    settings.product_updates = bool(data.get('productUpdates'))
    settings.timezone = (data.get('timezone') or 'UTC').strip() or 'UTC'
    settings.save(
        update_fields=[
            'workspace_name',
            'default_tool',
            'email_notifications',
            'product_updates',
            'timezone',
            'updated_at',
        ]
    )

    name_parts = name.split(' ', 1)
    user.first_name = name_parts[0]
    user.last_name = name_parts[1] if len(name_parts) > 1 else ''
    user.save(update_fields=['first_name', 'last_name'])

    return Response(serialize_user_settings(user, settings))
