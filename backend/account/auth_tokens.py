from django.core import signing

TOKEN_SALT = 'account.auth.token'
TOKEN_MAX_AGE_SECONDS = 60 * 60 * 24


def issue_access_token(user_id: int) -> str:
    return signing.dumps({'uid': user_id}, salt=TOKEN_SALT)


def parse_access_token(token: str) -> int | None:
    try:
        payload = signing.loads(
            token,
            salt=TOKEN_SALT,
            max_age=TOKEN_MAX_AGE_SECONDS,
        )
    except signing.BadSignature:
        return None

    user_id = payload.get('uid')
    return user_id if isinstance(user_id, int) else None
