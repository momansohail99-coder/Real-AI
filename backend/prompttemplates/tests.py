import json

from django.contrib.auth import get_user_model
from django.test import TestCase

from account.auth_tokens import issue_access_token

User = get_user_model()


class PromptTemplatesTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='templuser',
            email='templ@example.com',
            password='StrongPass123!',
        )
        self.token = issue_access_token(self.user.id)

    def test_create_and_list_templates(self):
        create_response = self.client.post(
            '/api/templates/',
            data=json.dumps(
                {
                    'title': 'Product Launch Copy',
                    'category': 'marketing',
                    'content': 'Write a launch email for our app.',
                    'isFavorite': True,
                }
            ),
            content_type='application/json',
            headers={'Authorization': f'Bearer {self.token}'},
        )
        self.assertEqual(create_response.status_code, 201)

        list_response = self.client.get(
            '/api/templates/',
            headers={'Authorization': f'Bearer {self.token}'},
        )
        self.assertEqual(list_response.status_code, 200)
        self.assertEqual(len(list_response.json()['templates']), 1)
