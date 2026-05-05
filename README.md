
Tasking — AI Workspace (Django + React + VectorDB + PostgreSQL)


A production-ready, full-stack AI workspace that combines chat, intelligent tools, document management, and analytics into a unified platform. Built with Django REST Framework and React, Tasking is designed for modern AI applications using vector search and Retrieval-Augmented Generation (RAG).

The system uses PostgreSQL as the primary database and integrates a vector database (via pgvector or external providers) to enable semantic search, embeddings, and intelligent data retrieval.


🚀 Features
Authentication & Authorization
Secure user registration, login, and token-based authentication.
AI Chat System
Persistent chat threads with context-aware conversations powered by LLM APIs.
AI Tools Engine
Execute AI-powered tools (writing, coding, data analysis) with execution history tracking.
Document Management
Store, manage, and retrieve structured and unstructured user content.
Prompt Templates
Create, reuse, and manage prompt libraries for consistent AI workflows.
Vector Search (RAG)
Semantic search over documents and chat history using embeddings.
Analytics Dashboard
Real-time insights into usage, activity, and system performance.
Plans & Billing UI
Subscription-ready frontend flows (Starter / Pro / Business).
User Settings
Customizable workspace preferences (theme, notifications, defaults).
Modern UI/UX
Responsive dashboard with light/dark mode support.



🏗️ Architecture Overview

Tasking follows a hybrid data architecture:

1. Relational Database (PostgreSQL)

Handles structured application data:

Users & authentication
Chat threads & messages
Documents & templates
Settings & subscriptions
Analytics data
2. Vector Database (Semantic Layer)

Handles embeddings and similarity search:

Document chunk embeddings
Chat history embeddings
Semantic retrieval for RAG pipelines

Supported approaches:

PostgreSQL + pgvector (recommended for unified architecture)
External vector databases such as:
Qdrant
Pinecone
Weaviate
Milvus


🧱 Tech Stack
Backend
Python 3.12+
Django 6
Django REST Framework
PostgreSQL + pgvector
django-cors-headers
Frontend
React 19
TypeScript
Vite 8
Tailwind CSS 4
Recharts
AI Layer
OpenAI-compatible APIs
Embedding models for vector search
RAG (Retrieval-Augmented Generation)



📁 Repository Structure
Path	Description
backend/	Django project (APIs, models, business logic)
frontend/	React SPA (dashboard UI)


⚙️ Environment Configuration

Create a .env file inside backend/:



# Django
DJANGO_SECRET_KEY=your_secret_key
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1



# Database (PostgreSQL)
DB_ENGINE=django.db.backends.postgresql
DB_NAME=tasking
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432



# Vector Database (choose one approach)
# For pgvector → same PostgreSQL instance
# For external providers:
VECTOR_DB_URL=
VECTOR_DB_API_KEY=


# AI Provider
AI_API_KEY=your_api_key
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4.1-mini


# CORS
CORS_ALLOWED_ORIGINS=http://localhost:5173

🛠️ Local Development Setup
1. Clone Repository
git clone <your-repo-url>
cd Tasking
2. Backend Setup (Django)
cd backend
python -m venv .venv

Activate environment:

Windows:
.\.venv\Scripts\Activate.ps1
macOS/Linux:
source .venv/bin/activate

Install dependencies:

pip install -r requirements.txt

Run migrations:

python manage.py migrate

Start server:

python manage.py runserver

API will run at:

http://127.0.0.1:8000
3. Frontend Setup (React)
cd frontend
npm install
npm run dev

Frontend runs at:

http://localhost:5173


🔗 API Structure

Base URL: /api/

Endpoint	Description
/api/auth/	Authentication & user management
/api/chat/	Chat system
/api/documents/	Document management
/api/tools/	AI tools execution
/api/templates/	Prompt templates
/api/settings/	User preferences
/api/analytics/	Analytics dashboard


🔍 Vector Search & RAG Workflow
User uploads or creates content
Content is split into chunks
Embeddings are generated via AI model
Stored in vector database
Query → similarity search
Relevant context → sent to LLM
AI response generated with context
🔐 Security Best Practices
Never commit .env files
Use strong secrets for production
Set DJANGO_DEBUG=False in production
Restrict ALLOWED_HOSTS and CORS origins
Use HTTPS in deployment
🧪 Troubleshooting
Issue	Solution
CORS errors	Check CORS_ALLOWED_ORIGINS
API not reachable	Ensure Django is running on port 8000
Migration errors	Run python manage.py migrate
AI not responding	Verify AI_API_KEY
Vector search not working	Ensure pgvector or external DB is properly configured
📌 Future Enhancements
Multi-tenant workspaces
Real-time collaboration
Plugin system for custom AI tools
Streaming LLM responses
Advanced caching for embeddings
📄 License

Specify your license (e.g., MIT License)
