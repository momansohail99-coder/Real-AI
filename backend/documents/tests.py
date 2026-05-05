import json

from django.contrib.auth import get_user_model
from django.test import TestCase

from account.auth_tokens import issue_access_token

User = get_user_model()


class DocumentsApiTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='docuser',
            email='doc@example.com',
            password='StrongPass123!',
        )
        self.token = issue_access_token(self.user.id)

    def test_create_and_list_documents(self):
        create_response = self.client.post(
            '/api/documents/',
            data=json.dumps({'title': 'Roadmap', 'content': 'Q2 goals'}),
            content_type='application/json',
            headers={'Authorization': f'Bearer {self.token}'},
        )
        self.assertEqual(create_response.status_code, 201)

        list_response = self.client.get(
            '/api/documents/',
            headers={'Authorization': f'Bearer {self.token}'},
        )
        self.assertEqual(list_response.status_code, 200)
        self.assertEqual(len(list_response.json()['documents']), 1)
