import json

from django.contrib.auth import get_user_model
from django.test import TestCase

from .auth_tokens import issue_access_token
from .models import Subscription

User = get_user_model()


class AccountAuthTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='john',
            email='john@example.com',
            password='StrongPass123!',
            first_name='John',
            last_name='Doe',
        )

    def test_login_returns_access_token_and_user(self):
        response = self.client.post(
            '/api/auth/login/',
            data=json.dumps(
                {'email': 'john@example.com', 'password': 'StrongPass123!'}
            ),
            content_type='application/json',
        )

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertIn('accessToken', payload)
        self.assertEqual(payload['user']['id'], self.user.id)
        self.assertEqual(payload['user']['email'], self.user.email)
        self.assertEqual(payload['user']['name'], 'John Doe')

    def test_login_rejects_invalid_credentials(self):
        response = self.client.post(
            '/api/auth/login/',
            data=json.dumps(
                {'email': 'john@example.com', 'password': 'WrongPassword'}
            ),
            content_type='application/json',
        )

        self.assertEqual(response.status_code, 401)
        self.assertEqual(response.json(), {'error': 'invalid_credentials'})

    def test_register_creates_user_and_returns_auth_payload(self):
        response = self.client.post(
            '/api/auth/register/',
            data=json.dumps(
                {
                    'name': 'Alice Smith',
                    'email': 'alice@example.com',
                    'password': 'StrongPass123!',
                }
            ),
            content_type='application/json',
        )

        self.assertEqual(response.status_code, 201)
        payload = response.json()
        self.assertIn('accessToken', payload)
        self.assertEqual(payload['user']['email'], 'alice@example.com')
        self.assertEqual(payload['user']['name'], 'Alice Smith')
        self.assertTrue(User.objects.filter(email='alice@example.com').exists())

    def test_me_returns_user_for_valid_token(self):
        token = issue_access_token(self.user.id)
        response = self.client.get(
            '/api/auth/me/',
            headers={'Authorization': f'Bearer {token}'},
        )

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(payload['id'], self.user.id)
        self.assertEqual(payload['email'], self.user.email)

    def test_dashboard_overview_returns_real_user_plan_data(self):
        token = issue_access_token(self.user.id)
        Subscription.objects.create(user=self.user, plan=Subscription.PLAN_BUSINESS)

        response = self.client.get(
            '/api/auth/dashboard/overview/',
            headers={'Authorization': f'Bearer {token}'},
        )

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(payload['user']['id'], self.user.id)
        self.assertEqual(payload['activePlan'], 'business')
        self.assertEqual(payload['activePlanPrice'], '$49/mo')
        self.assertGreaterEqual(payload['totalUsers'], 1)

    def test_billing_checkout_updates_subscription_plan(self):
        token = issue_access_token(self.user.id)
        response = self.client.post(
            '/api/auth/billing/checkout/',
            data=json.dumps({'plan': 'pro'}),
            content_type='application/json',
            headers={'Authorization': f'Bearer {token}'},
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['plan'], 'pro')
        subscription = Subscription.objects.get(user=self.user)
        self.assertEqual(subscription.plan, 'pro')
