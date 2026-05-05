import json
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.test import TestCase

from account.auth_tokens import issue_access_token

User = get_user_model()


class AiToolsTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='toolsuser',
            email='tools@example.com',
            password='StrongPass123!',
        )
        self.token = issue_access_token(self.user.id)

    def test_list_tools(self):
        response = self.client.get('/api/tools/')
        self.assertEqual(response.status_code, 200)
        self.assertGreaterEqual(len(response.json()['tools']), 4)

    @patch('aitools.views.generate_ai_reply', return_value='Tool output')
    def test_run_tool_and_list_executions(self, mocked_generate):
        run_response = self.client.post(
            '/api/tools/run/',
            data=json.dumps({'tool': 'writer', 'prompt': 'Write intro'}),
            content_type='application/json',
            headers={'Authorization': f'Bearer {self.token}'},
        )
        self.assertEqual(run_response.status_code, 201)
        self.assertEqual(run_response.json()['response'], 'Tool output')
        mocked_generate.assert_called_once_with('Write intro', 'writer')

        list_response = self.client.get(
            '/api/tools/executions/',
            headers={'Authorization': f'Bearer {self.token}'},
        )
        self.assertEqual(list_response.status_code, 200)
        self.assertEqual(len(list_response.json()['executions']), 1)
