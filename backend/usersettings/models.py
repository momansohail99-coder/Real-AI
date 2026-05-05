from django.conf import settings
from django.db import models


class UserSettings(models.Model):
    TOOL_WRITER = 'writer'
    TOOL_IMAGE = 'image'
    TOOL_CODE = 'code'
    TOOL_DATA = 'data'
    TOOL_CHOICES = [
        (TOOL_WRITER, 'Writer'),
        (TOOL_IMAGE, 'Image'),
        (TOOL_CODE, 'Code'),
        (TOOL_DATA, 'Data'),
    ]

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='app_settings',
    )
    workspace_name = models.CharField(max_length=120, default='My Workspace')
    default_tool = models.CharField(
        max_length=20,
        choices=TOOL_CHOICES,
        default=TOOL_WRITER,
    )
    email_notifications = models.BooleanField(default=True)
    product_updates = models.BooleanField(default=False)
    timezone = models.CharField(max_length=60, default='UTC')
    updated_at = models.DateTimeField(auto_now=True)
