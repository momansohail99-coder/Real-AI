from .models import UserSettings


def get_or_create_user_settings(user):
    settings, _ = UserSettings.objects.get_or_create(user=user)
    return settings


def serialize_user_settings(user, settings: UserSettings) -> dict:
    full_name = user.get_full_name().strip()
    name = full_name or user.get_username()
    return {
        'name': name,
        'email': user.email or '',
        'workspaceName': settings.workspace_name,
        'defaultTool': settings.default_tool,
        'emailNotifications': settings.email_notifications,
        'productUpdates': settings.product_updates,
        'timezone': settings.timezone,
    }
