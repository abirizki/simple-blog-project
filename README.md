# Simple Blog Project (FastAPI + React + Postgres + Docker)

## Run (using Docker)
1. Copy \`.env.sample\` to \`.env\` and set SECRET_KEY
2. docker-compose up --build

Backend: http://localhost:8000
Docs: http://localhost:8000/docs
Frontend: http://localhost:3000

API endpoints:
- POST /auth/register {username,password}
- POST /auth/login {username,password} -> returns access_token
- GET /posts
- POST /posts (auth)
- GET /posts/{id}
- PUT /posts/{id} (auth owner)
- DELETE /posts/{id} (auth owner)
- GET /comments/post/{post_id}
- POST /comments/post/{post_id} (auth)
