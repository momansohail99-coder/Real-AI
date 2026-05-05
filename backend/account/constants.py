from .models import Subscription

ERROR_INVALID_JSON = 'invalid_json'
ERROR_CREDENTIALS_REQUIRED = 'credentials_required'
ERROR_INVALID_CREDENTIALS = 'invalid_credentials'
ERROR_UNAUTHORIZED = 'unauthorized'
ERROR_EMAIL_IN_USE = 'email_in_use'
ERROR_INVALID_PLAN = 'invalid_plan'

PLAN_PRICING = {
    Subscription.PLAN_STARTER: '$0/mo',
    Subscription.PLAN_PRO: '$19/mo',
    Subscription.PLAN_BUSINESS: '$49/mo',
}

AVAILABLE_PLANS = [
    {
        'id': Subscription.PLAN_STARTER,
        'name': 'Starter',
        'price': PLAN_PRICING[Subscription.PLAN_STARTER],
    },
    {
        'id': Subscription.PLAN_PRO,
        'name': 'Pro',
        'price': PLAN_PRICING[Subscription.PLAN_PRO],
    },
    {
        'id': Subscription.PLAN_BUSINESS,
        'name': 'Business',
        'price': PLAN_PRICING[Subscription.PLAN_BUSINESS],
    },
]
