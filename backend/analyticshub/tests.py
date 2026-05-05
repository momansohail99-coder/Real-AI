from django.contrib.auth import get_user_model
from django.test import TestCase

from account.auth_tokens import issue_access_token

User = get_user_model()


class AnalyticsHubTests(TestCase):
    def test_requires_auth(self):
        response = self.client.get('/api/analytics/overview/')
        self.assertEqual(response.status_code, 401)

    def test_returns_overview_payload(self):
        user = User.objects.create_user(
            username='analytics-user',
            email='analytics@example.com',
            password='StrongPass123!',
        )
        token = issue_access_token(user.id)

        response = self.client.get(
            '/api/analytics/overview/',
            headers={'Authorization': f'Bearer {token}'},
        )
        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertIn('summary', payload)
        self.assertIn('weeklyUsage', payload)
        self.assertIn('toolDistribution', payload)
