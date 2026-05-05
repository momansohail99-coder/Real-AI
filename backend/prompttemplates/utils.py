from .models import PromptTemplate


def serialize_template(template: PromptTemplate) -> dict:
    return {
        'id': template.id,
        'title': template.title,
        'category': template.category,
        'content': template.content,
        'isFavorite': template.is_favorite,
        'createdAt': template.created_at.isoformat(),
        'updatedAt': template.updated_at.isoformat(),
    }
