from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from api.ai_service import AIServiceError, generate_ai_reply
from common.api_utils import error_response, get_request_data_dict
from common.auth_utils import get_authorized_user

from .constants import (
    ALLOWED_TOOLS,
    ERROR_AI_SERVICE,
    ERROR_INVALID_JSON,
    ERROR_INVALID_TOOL,
    ERROR_PROMPT_REQUIRED,
    ERROR_UNAUTHORIZED,
    TOOL_CATALOG,
)
from .models import ToolExecution
from .utils import serialize_execution


@api_view(['GET'])
@permission_classes([AllowAny])
def list_tools(request):
    return Response({'tools': TOOL_CATALOG})


@api_view(['GET'])
@permission_classes([AllowAny])
def list_executions(request):
    user = get_authorized_user(request)
    if user is None:
        return error_response(ERROR_UNAUTHORIZED, status.HTTP_401_UNAUTHORIZED)
    executions = ToolExecution.objects.filter(user=user)[:20]
    return Response({'executions': [serialize_execution(item) for item in executions]})


@api_view(['POST'])
@permission_classes([AllowAny])
def run_tool(request):
    user = get_authorized_user(request)
    if user is None:
        return error_response(ERROR_UNAUTHORIZED, status.HTTP_401_UNAUTHORIZED)

    data = get_request_data_dict(request.data)
    if data is None:
        return error_response(ERROR_INVALID_JSON, status.HTTP_400_BAD_REQUEST)

    tool = (data.get('tool') or '').strip().lower()
    prompt = (data.get('prompt') or '').strip()
    if tool not in ALLOWED_TOOLS:
        return error_response(ERROR_INVALID_TOOL, status.HTTP_400_BAD_REQUEST)
    if not prompt:
        return error_response(ERROR_PROMPT_REQUIRED, status.HTTP_400_BAD_REQUEST)

    try:
        response_text = generate_ai_reply(prompt, tool)
    except AIServiceError as exc:
        return error_response(
            ERROR_AI_SERVICE,
            status.HTTP_502_BAD_GATEWAY,
            detail=str(exc),
        )

    execution = ToolExecution.objects.create(
        user=user,
        tool=tool,
        prompt=prompt,
        response=response_text,
    )
    return Response(serialize_execution(execution), status=status.HTTP_201_CREATED)
