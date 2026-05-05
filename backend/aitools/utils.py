from .models import ToolExecution


def serialize_execution(execution: ToolExecution) -> dict:
    return {
        'id': execution.id,
        'tool': execution.tool,
        'prompt': execution.prompt,
        'response': execution.response,
        'createdAt': execution.created_at.isoformat(),
    }
