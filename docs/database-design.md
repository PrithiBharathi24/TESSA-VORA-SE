# Database Design & Entity Relationship Model

The database is built on **MySQL 8+** using Sequelize ORM.

## Entity Relationship Overview

- **User (1) ── (N) Child**: A parent user can create multiple child profiles.
- **Child (1) ── (N) Progress**: Tracks lesson completion and scores per child.
- **Child (1) ── (N) QuizAttempt**: Stores individual quiz attempt scores and timestamps.
- **Child (1) ── (N) Activity**: Logs timeline activity (lessons completed, rhymes watched, AI chats).
- **Child (1) ── (N) AIConversation**: Stores chat history between child and Tessa AI.
- **Child (1) ── (N) VoiceInteraction**: Logs spoken voice commands and intent processing.
- **Category (1) ── (N) Lesson**: Groups lessons under subjects (Alphabet, Numbers, Colors, Tamil).
- **Lesson (1) ── (N) LessonContent**: Step-by-step visual, text, and audio slides for each lesson.
- **Quiz (1) ── (N) QuizQuestion ── (N) QuizOption**: Multilevel structure for interactive quizzes.
