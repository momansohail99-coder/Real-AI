from django.conf import settings
from django.db import models


class Subscription(models.Model):
    PLAN_STARTER = 'starter'
    PLAN_PRO = 'pro'
    PLAN_BUSINESS = 'business'
    PLAN_CHOICES = [
        (PLAN_STARTER, 'Starter'),
        (PLAN_PRO, 'Pro'),
        (PLAN_BUSINESS, 'Business'),
    ]

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='subscription',
    )
    plan = models.CharField(
        max_length=20,
        choices=PLAN_CHOICES,
        default=PLAN_STARTER,
    )
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.user_id}:{self.plan}'
