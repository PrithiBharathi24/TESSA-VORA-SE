# TESSA VORA — System Architecture Overview

## Architectural Design Pattern
Tessa Vora follows a classic **Full-Stack MVC (Model-View-Controller)** pattern decoupled with a REST API backend and a single-page client frontend built with React.js + Vite.

```
┌───────────────────────────────────────────────────────────┐
│                     REACT.JS FRONTEND                     │
│  (Vite + React Router + Glassmorphic Design System + Web  │
│                   Speech API + Recharts)                  │
└─────────────────────────────┬─────────────────────────────┘
                              │ REST HTTP Requests (Axios)
                              ▼
┌───────────────────────────────────────────────────────────┐
│                  EXPRESS.JS NODE.JS SERVER                │
│  Routes ──► Controllers ──► Services ──► Sequelize ORM    │
└─────────────────────────────┬─────────────────────────────┘
                              │ SQL Parameterized Queries
                              ▼
┌───────────────────────────────────────────────────────────┐
│                      MYSQL 8+ DATABASE                    │
│   (Users, Children, Lessons, Quizzes, Rhymes, Progress)   │
└───────────────────────────────────────────────────────────┘
```

## Key Architectural Components

### 1. Controllers Layer (`server/controllers/`)
Processes incoming requests, validates input, calls core services or database operations, and returns standardized JSON responses:
```json
{
  "success": true,
  "data": {}
}
```

### 2. Services Layer (`server/services/`)
- `aiService.js`: Integrates external Gemini API with an autonomous local educational fallback engine.
- `youtubeService.js`: Integrates YouTube Data API with seed backup nursery rhyme catalog.
- `recommendationService.js`: Calculates weak subject performance and outputs targeted recommendations.

### 3. Client Context Architecture (`client/src/context/`)
- `AuthContext`: Parent JWT authorization token persistence.
- `ChildContext`: Active child profile selection state.
- `LanguageContext`: Global bilingual dictionary engine.
- `VoiceContext`: SpeechRecognition & SpeechSynthesis Web Speech manager.
