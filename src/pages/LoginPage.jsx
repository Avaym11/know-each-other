import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { isFirebaseConfigured } from '../firebase';
import {
  checkUsernameAvailable,
  createUser,
  normalizeUsername,
  validateUsernameFormat,
  verifyExistingUser,
} from '../services/db';

export default function LoginPage() {
  const navigate = useNavigate();
  const { username: savedUsername, setUsername } = useUser();

  const [input, setInput] = useState(savedUsername || '');
  const [pin, setPin] = useState('');
  const [status, setStatus] = useState('idle'); // idle | checking | available | taken | invalid
  const [statusMsg, setStatusMsg] = useState('');
  const [returningMode, setReturningMode] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const clean = normalizeUsername(input);
    setError('');
    setReturningMode(false);

    if (!clean) {
      setStatus('idle');
      setStatusMsg('');
      return;
    }

    const formatErr = validateUsernameFormat(clean);
    if (formatErr) {
      setStatus('invalid');
      setStatusMsg(formatErr);
      return;
    }

    if (!isFirebaseConfigured) {
      setStatus('invalid');
      setStatusMsg('Add your Firebase keys in .env first.');
      return;
    }

    setStatus('checking');
    setStatusMsg('Checking availability...');

    const timer = setTimeout(async () => {
      try {
        const available = await checkUsernameAvailable(clean);
        if (available) {
          setStatus('available');
          setStatusMsg(`@${clean} is available!`);
        } else {
          setStatus('taken');
          setStatusMsg(`@${clean} is already taken.`);
        }
      } catch (err) {
        setStatus('invalid');
        setStatusMsg('Could not reach Firestore. Check your .env & rules.');
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [input]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const clean = normalizeUsername(input);

    if (pin && !/^\d{4}$/.test(pin.trim())) {
      setError('PIN must be exactly 4 digits (or leave it blank).');
      return;
    }

    setSubmitting(true);
    try {
      if (status === 'available') {
        await createUser(clean, pin);
        setUsername(clean);
        navigate('/welcome');
      } else if (status === 'taken' && returningMode) {
        await verifyExistingUser(clean, pin);
        setUsername(clean);
        navigate('/welcome');
      } else {
        setError('Pick an available username or sign in if this one is yours.');
      }
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="card hero-card">
        <span className="pill-badge">NO GMAIL NEEDED ✨</span>
        <h1 className="app-title">How Well Do You Know Each Other?</h1>
        <p className="subtitle">
          Create a unique username, fill out 8 fun facts about yourself, and
          challenge your partner, bestie, or family!
        </p>

        {!isFirebaseConfigured && (
          <div className="alert-box">
            <strong>Setup required:</strong> Paste your Firebase config keys into{' '}
            <code>.env</code> and restart <code>npm run dev</code>.
          </div>
        )}

        <form onSubmit={handleSubmit} className="stack">
          <div className="field">
            <label htmlFor="username">Choose a Username</label>
            <div className="input-prefix-wrap">
              <span className="input-prefix">@</span>
              <input
                id="username"
                type="text"
                placeholder="cool_vibes99"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoComplete="off"
                autoFocus
              />
            </div>

            {status !== 'idle' && (
              <p className={`status-text status-${status}`}>{statusMsg}</p>
            )}

            {status === 'taken' && !returningMode && (
              <button
                type="button"
                className="link-btn"
                onClick={() => setReturningMode(true)}
              >
                Already yours? Sign back in as @{normalizeUsername(input)} →
              </button>
            )}
          </div>

          <div className="field">
            <label htmlFor="pin">
              4-Digit PIN{' '}
              <span className="muted">
                {returningMode ? '(if you set one)' : '(optional, protects your username)'}
              </span>
            </label>
            <input
              id="pin"
              type="password"
              inputMode="numeric"
              maxLength={4}
              placeholder="e.g., 1234"
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button
            type="submit"
            className="btn-primary"
            disabled={
              submitting ||
              status === 'checking' ||
              status === 'idle' ||
              status === 'invalid' ||
              (status === 'taken' && !returningMode)
            }
          >
            {submitting
              ? 'Loading...'
              : returningMode
              ? 'Continue to App →'
              : 'Claim Username & Start →'}
          </button>
        </form>
      </div>
    </div>
  );
}
