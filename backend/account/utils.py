from django.contrib.auth import get_user_model

from common.auth_utils import extract_bearer_token, get_authorized_user

User = get_user_model()


def serialize_user(user) -> dict:
    full_name = user.get_full_name().strip()
    name = full_name or user.get_username()
    return {
        'id': user.id,
        'name': name,
        'email': user.email or '',
    }


def split_full_name(name: str) -> tuple[str, str]:
    parts = name.split(' ', 1)
    first_name = parts[0]
    last_name = parts[1] if len(parts) > 1 else ''
    return first_name, last_name


def generate_username_from_email(email: str) -> str:
    base_username = email.split('@')[0].strip().lower() or 'user'
    candidate = base_username
    suffix = 1
    while User.objects.filter(username=candidate).exists():
        candidate = f'{base_username}{suffix}'
        suffix += 1
    return candidate
