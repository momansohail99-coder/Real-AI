

Tasking is a modern AI-powered workspace designed to streamline how users interact with intelligent tools, data, and conversations in one unified platform. It combines real-time chat, AI-driven tools, document management, and analytics, enhanced by a vector database to enable semantic search and context-aware responses through Retrieval-Augmented Generation (RAG).

Built with Django and React, Tasking provides a scalable and production-ready foundation for developing advanced AI applications that require structured data, intelligent retrieval, and seamless user experience.

Run locally:

Start the backend: 
cd backend && python -m venv .venv && .venv\Scripts\activate && pip install -r requirements.txt && python manage.py migrate && python manage.py runserver

start the frontend:
cd frontend && npm install && npm run dev
