# TESSA VORA — REST API Documentation

Base URL: `http://localhost:5000/api`

## Auth Endpoints
- `POST /auth/register` — Register parent account
- `POST /auth/login` — Login parent user
- `POST /auth/logout` — Logout user
- `GET /auth/me` — Get logged-in user profile (Requires Bearer Token)

## Child Profile Endpoints
- `GET /children` — Get parent's children
- `POST /children` — Create new child profile
- `GET /children/:id` — Get child profile details
- `PUT /children/:id` — Update child profile
- `DELETE /children/:id` — Delete child profile

## Lessons & Quizzes Endpoints
- `GET /lessons` — List lessons with category filters
- `GET /lessons/:id` — Get lesson details with interactive contents
- `POST /lessons/:id/complete` — Mark lesson completed for child
- `GET /quizzes` — List quizzes
- `GET /quizzes/:id` — Get quiz questions and options
- `POST /quizzes/:id/submit` — Submit quiz attempt score

## Nursery Rhymes & Stories Endpoints
- `GET /rhymes` — Get nursery rhymes catalog (YouTube API / fallback)
- `GET /rhymes/search` — Search rhymes by keyword
- `GET /stories` — List moral stories
- `GET /stories/:id` — Get story details

## AI & Voice Endpoints
- `POST /ai/chat` — Send query to Tessa AI chatbot
- `GET /ai/history/:childId` — Fetch chat log history
- `GET /progress/:childId/analytics` — Get parent dashboard metrics
- `GET /recommendations/:childId` — Get personalized learning recommendations
