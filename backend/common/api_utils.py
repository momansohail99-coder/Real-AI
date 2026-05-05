from rest_framework import status
from rest_framework.response import Response


def error_response(
    error_code: str,
    status_code: int = status.HTTP_400_BAD_REQUEST,
    detail: str | None = None,
) -> Response:
    payload = {'error': error_code}
    if detail:
        payload['detail'] = detail
    return Response(payload, status=status_code)


def get_request_data_dict(data) -> dict | None:
    return data if isinstance(data, dict) else None
