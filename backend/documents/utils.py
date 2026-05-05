from .models import Document


def serialize_document(document: Document) -> dict:
    return {
        'id': document.id,
        'title': document.title,
        'content': document.content,
        'createdAt': document.created_at.isoformat(),
        'updatedAt': document.updated_at.isoformat(),
    }
