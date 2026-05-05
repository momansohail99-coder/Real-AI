import json

from django.contrib.auth import get_user_model
from django.test import TestCase

from account.auth_tokens import issue_access_token

User = get_user_model()


class UserSettingsTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='maya',
            email='maya@example.com',
            password='StrongPass123!',
            first_name='Maya',
            last_name='Rao',
        )
        self.token = issue_access_token(self.user.id)

    def test_get_settings_returns_defaults(self):
        response = self.client.get(
            '/api/settings/',
            headers={'Authorization': f'Bearer {self.token}'},
        )
        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(payload['name'], 'Maya Rao')
        self.assertEqual(payload['defaultTool'], 'writer')
        self.assertEqual(payload['workspaceName'], 'My Workspace')

    def test_update_settings_persists_changes(self):
        response = self.client.put(
            '/api/settings/update/',
            data=json.dumps(
                {
                    'name': 'Maya Sharma',
                    'workspaceName': 'Tasking Team',
                    'defaultTool': 'code',
                    'emailNotifications': False,
                    'productUpdates': True,
                    'timezone': 'Asia/Karachi',
                }
            ),
            content_type='application/json',
            headers={'Authorization': f'Bearer {self.token}'},
        )
        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(payload['name'], 'Maya Sharma')
        self.assertEqual(payload['defaultTool'], 'code')
        self.assertEqual(payload['workspaceName'], 'Tasking Team')
