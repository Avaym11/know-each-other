import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import MyAnswersPage from './pages/MyAnswersPage';
import PartnerPage from './pages/PartnerPage';
import QuizPage from './pages/QuizPage';
import ResultPage from './pages/ResultPage';
import WaitingPage from './pages/WaitingPage';
import WelcomePage from './pages/WelcomePage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/welcome" element={<WelcomePage />} />
      <Route path="/my-answers" element={<MyAnswersPage />} />
      <Route path="/partner" element={<PartnerPage />} />
      <Route path="/quiz" element={<QuizPage />} />
      <Route path="/waiting" element={<WaitingPage />} />
      <Route path="/result" element={<ResultPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
