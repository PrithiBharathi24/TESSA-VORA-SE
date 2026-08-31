import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ChildDashboard from './pages/ChildDashboard';
import ParentDashboard from './pages/ParentDashboard';
import ManageChildrenPage from './pages/ManageChildrenPage';
import LearnPage from './pages/LearnPage';
import LessonViewerPage from './pages/LessonViewerPage';
import QuizPage from './pages/QuizPage';
import RhymesPage from './pages/RhymesPage';
import StoriesPage from './pages/StoriesPage';
import AITutorPage from './pages/AITutorPage';
import VoiceAssistantPage from './pages/VoiceAssistantPage';
import ProgressPage from './pages/ProgressPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* App Shell Routes */}
      <Route element={<MainLayout />}>
        <Route path="/child/dashboard" element={<ChildDashboard />} />
        <Route path="/parent/dashboard" element={<ParentDashboard />} />
        <Route path="/parent/children" element={<ManageChildrenPage />} />
        <Route path="/parent/progress" element={<ProgressPage />} />
        <Route path="/learn" element={<LearnPage />} />
        <Route path="/learn/:lessonId" element={<LessonViewerPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/rhymes" element={<RhymesPage />} />
        <Route path="/stories" element={<StoriesPage />} />
        <Route path="/ai-tutor" element={<AITutorPage />} />
        <Route path="/voice-assistant" element={<VoiceAssistantPage />} />
      </Route>
    </Routes>
  );
}

export default App;
