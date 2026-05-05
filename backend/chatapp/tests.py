from unittest.mock import patch

from django.test import TestCase


class ChatAppTests(TestCase):
    @patch('chatapp.services.generate_ai_reply', return_value='AI says hello')
    def test_send_message_returns_reply_and_thread_id(self, mocked_generate):
        response = self.client.post(
            '/api/chat/',
            data='{"message":"hello","tool":"writer"}',
            content_type='application/json',
        )

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(payload['reply'], 'AI says hello')
        self.assertIn('threadId', payload)
        mocked_generate.assert_called_once_with('hello', 'writer')

    @patch('chatapp.services.generate_ai_reply', return_value='AI says hello')
    def test_list_threads_contains_created_thread(self, _mocked_generate):
        send_response = self.client.post(
            '/api/chat/',
            data='{"message":"hello"}',
            content_type='application/json',
        )
        thread_id = send_response.json()['threadId']

        list_response = self.client.get('/api/chat/threads/')
        self.assertEqual(list_response.status_code, 200)
        threads = list_response.json()['threads']
        self.assertTrue(any(thread['id'] == thread_id for thread in threads))
