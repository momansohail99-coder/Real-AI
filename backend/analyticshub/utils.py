from datetime import timedelta

from django.utils import timezone

from .constants import WEEKDAY_NAMES


def start_of_day(days_ago: int = 0):
    now = timezone.now()
    target = now - timedelta(days=days_ago)
    return target.replace(hour=0, minute=0, second=0, microsecond=0)


def weekday_label(dt):
    return WEEKDAY_NAMES[dt.weekday()]
