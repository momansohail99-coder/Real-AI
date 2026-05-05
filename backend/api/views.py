from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

SERVICE_NAME = 'tasking-django-api'
STATUS_OK = 'ok'


@api_view(['GET'])
@permission_classes([AllowAny])
def health(request):
    return Response(
        {
            'status': STATUS_OK,
            'service': SERVICE_NAME,
        }
    )
