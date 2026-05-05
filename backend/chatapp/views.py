from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from common.api_utils import error_response, get_request_data_dict
from common.auth_utils import get_authorized_user

from .constants import (
    ALLOWED_TOOLS,
    ERROR_AI_SERVICE,
    ERROR_CHAT_NOT_FOUND,
    ERROR_INVALID_JSON,
    ERROR_INVALID_TOOL,
    ERROR_MESSAGE_REQUIRED,
)
from .models import ChatThread
from .services import AIServiceError, append_user_and_assistant_messages, create_or_get_thread
from .utils import serialize_thread


@api_view(['POST'])
@permission_classes([AllowAny])
def send_message(request):
    data = get_request_data_dict(request.data)
    if data is None:
        return error_response(ERROR_INVALID_JSON, status.HTTP_400_BAD_REQUEST)

    message = (data.get('message') or '').strip()
    if not message:
        return error_response(ERROR_MESSAGE_REQUIRED, status.HTTP_400_BAD_REQUEST)

    tool = data.get('tool')
    if tool is not None and tool not in ALLOWED_TOOLS:
        return error_response(ERROR_INVALID_TOOL, status.HTTP_400_BAD_REQUEST)

    user = get_authorized_user(request)
    thread = create_or_get_thread(user, data.get('threadId'), tool)
    if thread is None:
        return error_response(ERROR_CHAT_NOT_FOUND, status.HTTP_404_NOT_FOUND)

    try:
        reply = append_user_and_assistant_messages(thread, message, tool)
    except AIServiceError as exc:
        return error_response(
            ERROR_AI_SERVICE,
            status.HTTP_502_BAD_GATEWAY,
            detail=str(exc),
        )

    return Response({'reply': reply, 'threadId': str(thread.id)})


@api_view(['GET'])
@permission_classes([AllowAny])
def list_threads(request):
    user = get_authorized_user(request)
    if user is None:
        threads = ChatThread.objects.filter(user__isnull=True).prefetch_related('messages')[:20]
    else:
        threads = ChatThread.objects.filter(user=user).prefetch_related('messages')[:20]
    return Response({'threads': [serialize_thread(thread) for thread in threads]})


@api_view(['GET'])
@permission_classes([AllowAny])
def thread_detail(request, thread_id):
    user = get_authorized_user(request)
    queryset = ChatThread.objects.filter(id=thread_id).prefetch_related('messages')
    if user is None:
        thread = queryset.filter(user__isnull=True).first()
    else:
        thread = queryset.filter(user=user).first()
    if thread is None:
        return error_response(ERROR_CHAT_NOT_FOUND, status.HTTP_404_NOT_FOUND)
    return Response({'thread': serialize_thread(thread)})
