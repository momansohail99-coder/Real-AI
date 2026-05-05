from django.conf import settings
from django.db import models


class ToolExecution(models.Model):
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

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='tool_executions',
    )
    tool = models.CharField(max_length=20, choices=TOOL_CHOICES)
    prompt = models.TextField()
    response = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
