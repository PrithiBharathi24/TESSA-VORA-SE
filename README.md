# 🤖 TESSA VORA — AI-Enabled Interactive Learning Companion for Preschool Children

> BE CSE Academic Major Project — Complete Full-Stack MVC Web Application

---

## 🌟 Features Overview

- **🤖 Tessa AI Tutor Chatbot**: Preschool interactive tutor built with Gemini API integration and an offline educational fallback engine.
- **🎤 Web Speech Assistant**: Speech-to-Text (`SpeechRecognition`), Text-to-Speech (`SpeechSynthesis`), and Voice Command Processor ("Play rhymes", "Start quiz", "Open stories", "Go home").
- **🎵 YouTube Nursery Rhymes**: Integrated YouTube video player with live category filters and safe curated catalog fallback.
- **📖 Interactive Moral Stories**: Story library with Text-to-Speech read-aloud support in English and Tamil.
- **🧩 Interactive Quizzes & Lessons**: Image choice, matching, instant visual/audio feedback ("🎉 Great job!"), XP rewards, and streak tracking.
- **📊 Parent Analytics Dashboard**: Detailed Recharts analytics showing weekly learning hours, quiz performance, subject mastery, and child profile manager.
- **🌐 Bilingual Support**: Global switcher supporting English 🇬🇧, Tamil 🇮🇳, and Tanglish 💬.

---

## 🛠️ Technology Stack

- **Frontend**: React.js, Vite, JavaScript, HTML5, Vanilla CSS Glassmorphism System, Bootstrap 5, React Router, Axios, Recharts, React Icons.
- **Backend**: Node.js, Express.js, MVC Architecture, REST APIs, JWT Authentication, bcryptjs, CORS, express-validator.
- **Database**: MySQL 8+ with Sequelize ORM (Automatic database sync & seeders).

---

## 🚀 Quickstart & Installation

### 1. Prerequisites
- Node.js (v18+)
- MySQL Server (Running on `localhost:3306`)

### 2. Installation
Run the following root command to install all dependencies for root, server, and client:
```bash
npm run install-all
```

### 3. Database & Environment Setup
Create a `.env` file in `server/` (or copy `.env.example`):
```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=tessa_vora
DB_USER=root
DB_PASSWORD=
JWT_SECRET=tessa_vora_secret_key_2026
```

> **Note**: On server startup, Sequelize automatically creates the database `tessa_vora` if it does not exist and populates initial seed data!

### 4. Running the Application
To launch both backend server and client frontend concurrently:
```bash
npm run dev
```

- **Client App**: `http://localhost:3000`
- **Backend API**: `http://localhost:5000`

---

## 🔑 Demo Parent Credentials

- **Email**: `demo@tessavora.com`
- **Password**: `Demo@12345`
- **Demo Child**: `Tessa Demo` (Age 4)

---

## 📄 Documentation Links
- [Architecture Overview](docs/architecture.md)
- [Database Schema Design](docs/database-design.md)
- [REST API Specifications](docs/api-documentation.md)
