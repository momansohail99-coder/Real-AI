from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from common.api_utils import error_response, get_request_data_dict
from common.auth_utils import get_authorized_user

from .constants import (
    ERROR_DOCUMENT_NOT_FOUND,
    ERROR_INVALID_JSON,
    ERROR_TITLE_REQUIRED,
    ERROR_UNAUTHORIZED,
)
from .models import Document
from .utils import serialize_document


@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def documents_collection(request):
    user = get_authorized_user(request)
    if user is None:
        return error_response(ERROR_UNAUTHORIZED, status.HTTP_401_UNAUTHORIZED)

    if request.method == 'GET':
        docs = Document.objects.filter(user=user)
        return Response({'documents': [serialize_document(doc) for doc in docs]})

    data = get_request_data_dict(request.data)
    if data is None:
        return error_response(ERROR_INVALID_JSON, status.HTTP_400_BAD_REQUEST)

    title = (data.get('title') or '').strip()
    if not title:
        return error_response(ERROR_TITLE_REQUIRED, status.HTTP_400_BAD_REQUEST)

    content = (data.get('content') or '').strip()
    document = Document.objects.create(user=user, title=title, content=content)
    return Response(serialize_document(document), status=status.HTTP_201_CREATED)


@api_view(['PUT', 'DELETE'])
@permission_classes([AllowAny])
def document_item(request, document_id: int):
    user = get_authorized_user(request)
    if user is None:
        return error_response(ERROR_UNAUTHORIZED, status.HTTP_401_UNAUTHORIZED)

    document = Document.objects.filter(id=document_id, user=user).first()
    if document is None:
        return error_response(ERROR_DOCUMENT_NOT_FOUND, status.HTTP_404_NOT_FOUND)

    if request.method == 'DELETE':
        document.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    data = get_request_data_dict(request.data)
    if data is None:
        return error_response(ERROR_INVALID_JSON, status.HTTP_400_BAD_REQUEST)

    title = (data.get('title') or '').strip()
    if not title:
        return error_response(ERROR_TITLE_REQUIRED, status.HTTP_400_BAD_REQUEST)

    document.title = title
    document.content = (data.get('content') or '').strip()
    document.save(update_fields=['title', 'content', 'updated_at'])
    return Response(serialize_document(document))
