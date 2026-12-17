import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';
import { useUser } from '../context/UserContext';
import { getUserData, submitQuizScore } from '../services/db';

export default function QuizPage() {
  const navigate = useNavigate();
  const { username, category, partnerUsername, roomId } = useUser();

  const [questions, setQuestions] = useState([]);
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!username || !category || !partnerUsername || !roomId) {
      navigate('/partner');
      return;
    }

    getUserData(partnerUsername)
      .then((data) => {
        const list = data?.answers?.[category] || [];
        if (list.length < 8) {
          setError(`@${partnerUsername}'s quiz is not ready yet.`);
        } else {
          setQuestions(list);
        }
      })
      .catch(() => setError('Could not load quiz questions.'))
      .finally(() => setLoading(false));
  }, [username, category, partnerUsername, roomId, navigate]);

  if (loading) {
    return (
      <div className="page-shell">
        <div className="card center-box">
          <p className="subtitle">Loading @{partnerUsername}'s quiz...</p>
        </div>
      </div>
    );
  }

  if (error && !questions.length) {
    return (
      <div className="page-shell">
        <div className="card center-box">
          <p className="error-text">{error}</p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => navigate('/partner')}
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const currentQ = questions[step];
  const selectedOption = picks[currentQ.questionId] || '';
  const displayPrompt = (currentQ.partnerText || currentQ.selfText).replace(
    '{name}',
    `@${partnerUsername}`
  );

  const handleSelect = (option) => {
    setError('');
    setPicks((prev) => ({ ...prev, [currentQ.questionId]: option }));
  };

  const handleNext = async () => {
    if (!selectedOption) {
      setError('Pick one option before continuing!');
      return;
    }

    if (step < questions.length - 1) {
      setStep((s) => s + 1);
      return;
    }

    setSubmitting(true);
    try {
      let score = 0;
      questions.forEach((q) => {
        if (picks[q.questionId] === q.correctAnswer) {
          score += 1;
        }
      });

      await submitQuizScore(roomId, username, score);
      navigate('/waiting');
    } catch (err) {
      setError(err.message || 'Could not submit your score. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="top-bar">
        <span className="user-chip">Guessing @{partnerUsername}</span>
        <span className="user-chip">{category.toUpperCase()}</span>
      </div>

      <div className="card">
        <ProgressBar
          current={step + 1}
          total={questions.length}
          label={`Question ${step + 1} of ${questions.length}`}
        />

        <QuestionCard
          questionText={displayPrompt}
          options={currentQ.options}
          selectedOption={selectedOption}
          onSelect={handleSelect}
        />

        {error && <p className="error-text">{error}</p>}

        <div className="nav-actions">
          <button
            type="button"
            className="btn-secondary"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            ← Back
          </button>

          <button
            type="button"
            className="btn-primary"
            disabled={submitting || !selectedOption}
            onClick={handleNext}
          >
            {submitting
              ? 'Locking In...'
              : step === questions.length - 1
              ? 'Submit Answers 🔒'
              : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
}
