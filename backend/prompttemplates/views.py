from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from common.api_utils import error_response, get_request_data_dict
from common.auth_utils import get_authorized_user

from .constants import (
    ERROR_CONTENT_REQUIRED,
    ERROR_INVALID_JSON,
    ERROR_TEMPLATE_NOT_FOUND,
    ERROR_TITLE_REQUIRED,
    ERROR_UNAUTHORIZED,
)
from .models import PromptTemplate
from .utils import serialize_template


@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def templates_collection(request):
    user = get_authorized_user(request)
    if user is None:
        return error_response(ERROR_UNAUTHORIZED, status.HTTP_401_UNAUTHORIZED)

    if request.method == 'GET':
        templates = PromptTemplate.objects.filter(user=user)
        return Response({'templates': [serialize_template(item) for item in templates]})

    data = get_request_data_dict(request.data)
    if data is None:
        return error_response(ERROR_INVALID_JSON, status.HTTP_400_BAD_REQUEST)

    title = (data.get('title') or '').strip()
    content = (data.get('content') or '').strip()
    if not title:
        return error_response(ERROR_TITLE_REQUIRED, status.HTTP_400_BAD_REQUEST)
    if not content:
        return error_response(ERROR_CONTENT_REQUIRED, status.HTTP_400_BAD_REQUEST)

    category = (data.get('category') or 'general').strip() or 'general'
    template = PromptTemplate.objects.create(
        user=user,
        title=title,
        content=content,
        category=category,
        is_favorite=bool(data.get('isFavorite')),
    )
    return Response(serialize_template(template), status=status.HTTP_201_CREATED)


@api_view(['PUT', 'DELETE'])
@permission_classes([AllowAny])
def template_item(request, template_id: int):
    user = get_authorized_user(request)
    if user is None:
        return error_response(ERROR_UNAUTHORIZED, status.HTTP_401_UNAUTHORIZED)

    template = PromptTemplate.objects.filter(id=template_id, user=user).first()
    if template is None:
        return error_response(ERROR_TEMPLATE_NOT_FOUND, status.HTTP_404_NOT_FOUND)

    if request.method == 'DELETE':
        template.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    data = get_request_data_dict(request.data)
    if data is None:
        return error_response(ERROR_INVALID_JSON, status.HTTP_400_BAD_REQUEST)

    title = (data.get('title') or '').strip()
    content = (data.get('content') or '').strip()
    if not title:
        return error_response(ERROR_TITLE_REQUIRED, status.HTTP_400_BAD_REQUEST)
    if not content:
        return error_response(ERROR_CONTENT_REQUIRED, status.HTTP_400_BAD_REQUEST)

    template.title = title
    template.content = content
    template.category = (data.get('category') or 'general').strip() or 'general'
    template.is_favorite = bool(data.get('isFavorite'))
    template.save(
        update_fields=['title', 'content', 'category', 'is_favorite', 'updated_at']
    )
    return Response(serialize_template(template))
