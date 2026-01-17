# Phase II Todo Web Application

This is the Phase II implementation of the Todo application, evolving from a CLI-based app to a full-stack web application with multiple users and persistent storage.

## Technology Stack

- **Frontend**: Next.js 16+ with App Router
- **Backend**: Python FastAPI
- **Database**: Neon Serverless PostgreSQL
- **ORM**: SQLModel
- **Authentication**: Better Auth with JWT
- **Architecture**: Full-stack monorepo

## Features

- User authentication and authorization
- Multi-user support with data isolation
- Todo management (Create, Read, Update, Delete)
- Filtering and sorting capabilities
- Responsive web interface
- Secure JWT-based authentication

## Project Structure

```
project-root/
├── src/
│   ├── frontend/          # Next.js application
│   │   ├── app/          # App Router pages
│   │   ├── components/   # Reusable components
│   │   ├── lib/          # Utilities and API client
│   │   └── public/       # Static assets
│   └── backend/          # FastAPI application
│       ├── app/          # Application code
│       ├── models/       # SQLModel database models
│       ├── schemas/      # Pydantic schemas
│       ├── api/          # API routes
│       └── tests/        # Backend tests
├── specs/                # Specification files
└── docker-compose.yml    # Container configuration
```

## Setup

### Prerequisites

- Node.js 16+
- Python 3.13+
- Docker and Docker Compose
- Git

### Environment Configuration

1. Create a `.env` file in `src/backend/` based on `.env.example`
2. Create a `.env.local` file in `src/frontend/` based on `.env.local.example`

### Running the Application

#### Using Docker Compose

```bash
docker-compose up --build
```

The frontend will be available at `http://localhost:3000` and the backend API at `http://localhost:8000`.

#### Running Separately

**Backend:**

```bash
cd src/backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**Frontend:**

```bash
cd src/frontend
npm install
npm run dev
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Todos

- `GET /api/todos` - Get all todos for authenticated user
- `POST /api/todos` - Create a new todo
- `GET /api/todos/{id}` - Get a specific todo
- `PUT /api/todos/{id}` - Update a specific todo
- `DELETE /api/todos/{id}` - Delete a specific todo

### Users

- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

## Development

The project follows a spec-driven development approach:

1. Specifications in `specs/` directory
2. Implementation following the task breakdown in `specs/tasks.md`
3. All changes should adhere to the project constitution

## Testing

Backend tests can be run with:

```bash
cd src/backend
pytest
```

Frontend tests can be run with:

```bash
cd src/frontend
npm test
```