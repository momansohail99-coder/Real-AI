


# Tasking — AI Workspace (Django + React)


## Overview


Tasking is a full-stack AI workspace designed to manage conversations, documents, and AI-powered workflows in a single platform. It combines a **Django REST API backend** with a **React-based frontend** to deliver a scalable and modern application.


The system uses **PostgreSQL as the primary database** and integrates a **vector database (pgvector or external providers)** to enable semantic search and Retrieval-Augmented Generation (RAG). This allows the application to understand and retrieve relevant user data for more accurate AI responses.

---


## How to Run the Application


### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd Tasking
```

---


### 2. Backend Setup (Django)

```bash
cd backend
python -m venv .venv
```

Activate virtual environment:

* Windows:

```bash
.\.venv\Scripts\Activate.ps1
```

* macOS/Linux:

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create environment file:

```bash
copy .env.example .env
```

Update required variables in `.env`:

* PostgreSQL database credentials
* AI API key and model
* Vector database configuration (pgvector or external)

Run migrations and start server:

```bash
python manage.py migrate
python manage.py runserver
```

Backend runs on:

```
http://127.0.0.1:8000
```

---



### 3. Frontend Setup (React)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## Notes

* Ensure PostgreSQL is running before starting the backend
* Configure vector database for semantic search features
* Do not commit `.env` or sensitive credentials
