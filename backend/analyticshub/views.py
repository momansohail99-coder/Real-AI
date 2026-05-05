from django.db.models import Count
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from chatapp.models import ChatMessage
from common.api_utils import error_response
from common.auth_utils import get_authorized_user
from documents.models import Document
from prompttemplates.models import PromptTemplate

from .constants import ERROR_UNAUTHORIZED
from .utils import start_of_day, weekday_label


@api_view(['GET'])
@permission_classes([AllowAny])
def analytics_overview(request):
    user = get_authorized_user(request)
    if user is None:
        return error_response(ERROR_UNAUTHORIZED, status.HTTP_401_UNAUTHORIZED)

    chats_count = user.chat_threads.count()
    messages_count = ChatMessage.objects.filter(thread__user=user).count()
    docs_count = Document.objects.filter(user=user).count()
    templates_count = PromptTemplate.objects.filter(user=user).count()

    usage = []
    for i in range(6, -1, -1):
        start = start_of_day(i)
        end = start_of_day(i - 1) if i > 0 else None
        query = ChatMessage.objects.filter(
            thread__user=user,
            created_at__gte=start,
        )
        if end is not None:
            query = query.filter(created_at__lt=end)
        usage.append({'day': weekday_label(start), 'messages': query.count()})

    tool_distribution_qs = (
        user.tool_executions.values('tool')
        .annotate(count=Count('id'))
        .order_by('-count')
    )
    tool_distribution = list(tool_distribution_qs)

    return Response(
        {
            'summary': {
                'chats': chats_count,
                'messages': messages_count,
                'documents': docs_count,
                'templates': templates_count,
            },
            'weeklyUsage': usage,
            'toolDistribution': tool_distribution,
        }
    )
