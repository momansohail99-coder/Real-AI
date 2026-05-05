from .models import ChatThread


def build_thread_title(message: str) -> str:
    trimmed = message.strip()
    if not trimmed:
        return 'New chat'
    return trimmed[:48] + ('…' if len(trimmed) > 48 else '')


def serialize_message(message) -> dict:
    return {
        'id': message.id,
        'role': message.role,
        'content': message.content,
        'createdAt': message.created_at.isoformat(),
    }


def serialize_thread(thread: ChatThread) -> dict:
    return {
        'id': str(thread.id),
        'title': thread.title,
        'selectedTool': thread.selected_tool,
        'updatedAt': thread.updated_at.isoformat(),
        'messages': [serialize_message(msg) for msg in thread.messages.all()],
    }
