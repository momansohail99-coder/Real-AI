import json
import os
from urllib import error, request

TOOL_SYSTEM_PROMPTS = {
    'writer': (
        'You are a professional writing assistant. Respond with polished, clear, '
        'and concise writing.'
    ),
    'code': (
        'You are a senior software engineer. Provide correct, minimal, and clean '
        'code-focused responses.'
    ),
    'image': (
        'You are an image ideation assistant. Provide clear visual concepts, '
        'prompts, style ideas, and creative directions.'
    ),
    'data': (
        'You are a data analysis assistant. Explain insights with clear reasoning '
        'and actionable recommendations.'
    ),
}

DEFAULT_SYSTEM_PROMPT = (
    'You are a helpful AI assistant. Give accurate, practical, and concise answers.'
)


class AIServiceError(Exception):
    pass


def _get_env(name: str) -> str:
    value = (os.getenv(name) or '').strip()
    if not value:
        raise AIServiceError(f'missing_{name.lower()}')
    return value


def _build_messages(message: str, tool: str | None) -> list[dict]:
    system_prompt = TOOL_SYSTEM_PROMPTS.get(tool, DEFAULT_SYSTEM_PROMPT)
    return [
        {'role': 'system', 'content': system_prompt},
        {'role': 'user', 'content': message},
    ]


def generate_ai_reply(message: str, tool: str | None) -> str:
    api_key = _get_env('AI_API_KEY')
    base_url = (os.getenv('AI_BASE_URL') or 'https://api.openai.com/v1').rstrip('/')
    model = (os.getenv('AI_MODEL') or 'gpt-4.1-mini').strip()

    payload = {
        'model': model,
        'messages': _build_messages(message, tool),
        'temperature': 0.7,
    }
    req = request.Request(
        f'{base_url}/chat/completions',
        data=json.dumps(payload).encode('utf-8'),
        headers={
            'Authorization': f'Bearer {api_key}',
            'Content-Type': 'application/json',
        },
        method='POST',
    )

    try:
        with request.urlopen(req, timeout=40) as response:
            body = response.read().decode('utf-8')
    except error.HTTPError as exc:
        try:
            error_body = exc.read().decode('utf-8')
        except Exception:
            error_body = ''
        raise AIServiceError(f'ai_http_error_{exc.code}:{error_body}') from exc
    except error.URLError as exc:
        raise AIServiceError('ai_network_error') from exc

    try:
        data = json.loads(body)
        reply = data['choices'][0]['message']['content'].strip()
    except (KeyError, IndexError, TypeError, json.JSONDecodeError) as exc:
        raise AIServiceError('ai_invalid_response') from exc

    if not reply:
        raise AIServiceError('ai_empty_reply')
    return reply
