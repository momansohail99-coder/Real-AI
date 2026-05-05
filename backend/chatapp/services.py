from api.ai_service import AIServiceError, generate_ai_reply

from .models import ChatMessage, ChatThread
from .utils import build_thread_title


def create_or_get_thread(user, thread_id: str | None, tool: str | None) -> ChatThread | None:
    if thread_id:
        queryset = ChatThread.objects.filter(id=thread_id)
        if user is not None:
            queryset = queryset.filter(user=user)
        else:
            queryset = queryset.filter(user__isnull=True)
        thread = queryset.first()
        if thread:
            if tool != thread.selected_tool:
                thread.selected_tool = tool
                thread.save(update_fields=['selected_tool', 'updated_at'])
            return thread
        return None

    return ChatThread.objects.create(user=user, selected_tool=tool)


def append_user_and_assistant_messages(
    thread: ChatThread,
    message: str,
    tool: str | None,
) -> str:
    ChatMessage.objects.create(
        thread=thread,
        role=ChatMessage.ROLE_USER,
        content=message,
    )
    if thread.title == 'New chat':
        thread.title = build_thread_title(message)
        thread.save(update_fields=['title', 'updated_at'])

    reply = generate_ai_reply(message, tool)
    ChatMessage.objects.create(
        thread=thread,
        role=ChatMessage.ROLE_ASSISTANT,
        content=reply,
    )
    return reply


__all__ = ['AIServiceError', 'append_user_and_assistant_messages', 'create_or_get_thread']
