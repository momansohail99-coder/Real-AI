from django.contrib.auth import authenticate, get_user_model
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from common.api_utils import error_response, get_request_data_dict
from .auth_tokens import issue_access_token
from .constants import (
    AVAILABLE_PLANS,
    ERROR_CREDENTIALS_REQUIRED,
    ERROR_EMAIL_IN_USE,
    ERROR_INVALID_CREDENTIALS,
    ERROR_INVALID_JSON,
    ERROR_INVALID_PLAN,
    ERROR_UNAUTHORIZED,
    PLAN_PRICING,
)
from .models import Subscription
from .utils import (
    generate_username_from_email,
    get_authorized_user,
    serialize_user,
    split_full_name,
)

User = get_user_model()


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    data = get_request_data_dict(request.data)
    if data is None:
        return error_response(ERROR_INVALID_JSON, status.HTTP_400_BAD_REQUEST)

    name = (data.get('name') or '').strip()
    email = (data.get('email') or '').strip().lower()
    password = (data.get('password') or '').strip()
    if not name or not email or not password:
        return error_response(ERROR_CREDENTIALS_REQUIRED, status.HTTP_400_BAD_REQUEST)

    if User.objects.filter(email__iexact=email).exists():
        return error_response(ERROR_EMAIL_IN_USE, status.HTTP_409_CONFLICT)

    first_name, last_name = split_full_name(name)

    user = User.objects.create_user(
        username=generate_username_from_email(email),
        email=email,
        password=password,
        first_name=first_name,
        last_name=last_name,
    )

    return Response(
        {
            'accessToken': issue_access_token(user.id),
            'user': serialize_user(user),
        },
        status=status.HTTP_201_CREATED,
    )


@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    data = get_request_data_dict(request.data)
    if data is None:
        return error_response(ERROR_INVALID_JSON, status.HTTP_400_BAD_REQUEST)

    email = (data.get('email') or '').strip()
    password = (data.get('password') or '').strip()
    if not email or not password:
        return error_response(ERROR_CREDENTIALS_REQUIRED, status.HTTP_400_BAD_REQUEST)

    user_qs = User.objects.filter(email__iexact=email)
    user = user_qs.first()
    if user is None:
        return error_response(ERROR_INVALID_CREDENTIALS, status.HTTP_401_UNAUTHORIZED)

    authenticated_user = authenticate(
        request=request,
        username=user.get_username(),
        password=password,
    )
    if authenticated_user is None:
        return error_response(ERROR_INVALID_CREDENTIALS, status.HTTP_401_UNAUTHORIZED)

    return Response(
        {
            'accessToken': issue_access_token(authenticated_user.id),
            'user': serialize_user(authenticated_user),
        }
    )


@api_view(['POST'])
@permission_classes([AllowAny])
def billing_checkout(request):
    user = get_authorized_user(request)
    if user is None:
        return error_response(ERROR_UNAUTHORIZED, status.HTTP_401_UNAUTHORIZED)

    data = get_request_data_dict(request.data)
    if data is None:
        return error_response(ERROR_INVALID_JSON, status.HTTP_400_BAD_REQUEST)

    plan = (data.get('plan') or '').strip().lower()
    if plan not in PLAN_PRICING:
        return error_response(ERROR_INVALID_PLAN, status.HTTP_400_BAD_REQUEST)

    subscription, _ = Subscription.objects.get_or_create(user=user)
    subscription.plan = plan
    subscription.save(update_fields=['plan', 'updated_at'])

    return Response(
        {
            'ok': True,
            'plan': plan,
            'price': PLAN_PRICING[plan],
        }
    )


@api_view(['GET'])
@permission_classes([AllowAny])
def dashboard_overview(request):
    user = get_authorized_user(request)
    if user is None:
        return error_response(ERROR_UNAUTHORIZED, status.HTTP_401_UNAUTHORIZED)

    subscription, _ = Subscription.objects.get_or_create(user=user)

    return Response(
        {
            'user': serialize_user(user),
            'activePlan': subscription.plan,
            'activePlanPrice': PLAN_PRICING[subscription.plan],
            'totalUsers': User.objects.count(),
            'availablePlans': AVAILABLE_PLANS,
        }
    )


@api_view(['GET'])
@permission_classes([AllowAny])
def me(request):
    user = get_authorized_user(request)
    if user is None:
        return error_response(ERROR_UNAUTHORIZED, status.HTTP_401_UNAUTHORIZED)

    return Response(serialize_user(user))
