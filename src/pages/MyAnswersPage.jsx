import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import { useUser } from '../context/UserContext';
import {
  QUESTIONS,
  generateAutoDistractors,
  shuffleArray,
} from '../data/questions';
import { saveUserAnswers } from '../services/db';

export default function MyAnswersPage() {
  const navigate = useNavigate();
  const { username, category } = useUser();

  const questionList = QUESTIONS[category] || [];

  const [step, setStep] = useState(0);
  const [entries, setEntries] = useState(() =>
    questionList.map((q) => ({
      questionId: q.id,
      correctAnswer: '',
      mode: 'auto', // 'auto' | 'custom'
      autoOptions: generateAutoDistractors(q, ''),
      customOptions: ['', '', ''],
    }))
  );
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!username) navigate('/');
    else if (!category) navigate('/welcome');
  }, [username, category, navigate]);

  if (!questionList.length) return null;

  const currentQuestion = questionList[step];
  const currentEntry = entries[step];

  const updateCurrent = (patch) => {
    setError('');
    setEntries((prev) =>
      prev.map((item, idx) => (idx === step ? { ...item, ...patch } : item))
    );
  };

  const handleCorrectAnswerChange = (val) => {
    const cleanVal = val.trim().toLowerCase();
    let updatedAuto = currentEntry.autoOptions;
    if (
      updatedAuto.some((opt) => opt.trim().toLowerCase() === cleanVal)
    ) {
      updatedAuto = generateAutoDistractors(currentQuestion, val);
    }
    updateCurrent({ correctAnswer: val, autoOptions: updatedAuto });
  };

  const handleCustomOptionChange = (optIndex, val) => {
    const next = [...currentEntry.customOptions];
    next[optIndex] = val;
    updateCurrent({ customOptions: next });
  };

  const handleRerollAuto = () => {
    updateCurrent({
      autoOptions: generateAutoDistractors(
        currentQuestion,
        currentEntry.correctAnswer
      ),
    });
  };

  const validateCurrentStep = () => {
    const answer = currentEntry.correctAnswer.trim();
    if (!answer) {
      setError('Please type your correct answer first.');
      return false;
    }

    const distractors =
      currentEntry.mode === 'auto'
        ? currentEntry.autoOptions
        : currentEntry.customOptions.map((o) => o.trim());

    if (distractors.some((d) => !d)) {
      setError('Please fill in all 3 custom wrong options (or switch to Auto).');
      return false;
    }

    const allFour = [answer, ...distractors].map((x) => x.toLowerCase());
    if (new Set(allFour).size < 4) {
      setError('All 4 options must be different from each other.');
      return false;
    }

    return true;
  };

  const handleNext = async () => {
    if (!validateCurrentStep()) return;

    if (step < questionList.length - 1) {
      setStep((s) => s + 1);
      return;
    }

    setSaving(true);
    try {
      const payload = entries.map((entry, idx) => {
        const q = questionList[idx];
        const correct = entry.correctAnswer.trim();
        const distractors =
          entry.mode === 'auto'
            ? entry.autoOptions
            : entry.customOptions.map((o) => o.trim());

        return {
          questionId: q.id,
          selfText: q.selfText,
          partnerText: q.partnerText,
          correctAnswer: correct,
          options: shuffleArray([correct, ...distractors]),
        };
      });

      await saveUserAnswers(username, category, payload);
      navigate('/partner');
    } catch (err) {
      setError(err.message || 'Could not save answers. Try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="top-bar">
        <button
          type="button"
          className="btn-ghost"
          onClick={() => navigate('/welcome')}
        >
          ← Categories
        </button>
        <span className="user-chip">
          {category.toUpperCase()} • @{username}
        </span>
      </div>

      <div className="card">
        <ProgressBar
          current={step + 1}
          total={questionList.length}
          label={`Your Answer ${step + 1} of ${questionList.length}`}
        />

        <h2 className="question-title">{currentQuestion.selfText}</h2>

        <div className="field">
          <label htmlFor="correct-answer">Your Real Answer (Correct Option)</label>
          <input
            id="correct-answer"
            type="text"
            placeholder={currentQuestion.placeholder}
            value={currentEntry.correctAnswer}
            onChange={(e) => handleCorrectAnswerChange(e.target.value)}
            autoFocus
          />
        </div>

        <div className="mode-box">
          <p className="mode-label">
            How should we create the other 3 wrong options?
          </p>
          <div className="mode-toggle">
            <button
              type="button"
              className={`toggle-pill ${
                currentEntry.mode === 'auto' ? 'active' : ''
              }`}
              onClick={() => updateCurrent({ mode: 'auto' })}
            >
              ✨ Auto Options
            </button>
            <button
              type="button"
              className={`toggle-pill ${
                currentEntry.mode === 'custom' ? 'active' : ''
              }`}
              onClick={() => updateCurrent({ mode: 'custom' })}
            >
              ✍️ Custom Options
            </button>
          </div>

          {currentEntry.mode === 'auto' ? (
            <div className="auto-preview">
              <div className="auto-preview-head">
                <span>Auto-generated wrong options:</span>
                <button
                  type="button"
                  className="link-btn"
                  onClick={handleRerollAuto}
                >
                  🎲 Shuffle decoys
                </button>
              </div>
              <div className="chip-row">
                {currentEntry.autoOptions.map((opt, idx) => (
                  <span key={idx} className="decoy-chip">
                    {opt}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="custom-options-stack">
              {[0, 1, 2].map((idx) => (
                <input
                  key={idx}
                  type="text"
                  placeholder={`Custom wrong option #${idx + 1}`}
                  value={currentEntry.customOptions[idx]}
                  onChange={(e) =>
                    handleCustomOptionChange(idx, e.target.value)
                  }
                />
              ))}
            </div>
          )}
        </div>

        {error && <p className="error-text">{error}</p>}

        <div className="nav-actions">
          <button
            type="button"
            className="btn-secondary"
            disabled={step === 0}
            onClick={() => {
              setError('');
              setStep((s) => Math.max(0, s - 1));
            }}
          >
            ← Back
          </button>

          <button
            type="button"
            className="btn-primary"
            disabled={saving}
            onClick={handleNext}
          >
            {saving
              ? 'Saving...'
              : step === questionList.length - 1
              ? 'Finish & Connect Partner →'
              : 'Next Question →'}
          </button>
        </div>
      </div>
    </div>
  );
}
