from django.contrib.auth import get_user_model

from account.auth_tokens import parse_access_token

User = get_user_model()


def extract_bearer_token(request) -> str | None:
    auth_header = request.headers.get('Authorization', '')
    if not auth_header.startswith('Bearer '):
        return None
    token = auth_header.removeprefix('Bearer ').strip()
    return token or None


def get_authorized_user(request):
    token = extract_bearer_token(request)
    if token is None:
        return None
    user_id = parse_access_token(token)
    if user_id is None:
        return None
    return User.objects.filter(id=user_id).first()
