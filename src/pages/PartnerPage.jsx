import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { createOrJoinRoom, normalizeUsername } from '../services/db';

export default function PartnerPage() {
  const navigate = useNavigate();
  const { username, category, setMatchInfo } = useUser();

  const [partnerInput, setPartnerInput] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!username) navigate('/');
    else if (!category) navigate('/welcome');
  }, [username, category, navigate]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(username);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleConnect = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { roomId, partner } = await createOrJoinRoom(
        username,
        partnerInput,
        category
      );
      setMatchInfo(partner, roomId);
      navigate('/quiz');
    } catch (err) {
      setError(err.message || 'Could not connect right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="top-bar">
        <button
          type="button"
          className="btn-ghost"
          onClick={() => navigate('/my-answers')}
        >
          Edit My Answers
        </button>
        <span className="user-chip">{category.toUpperCase()}</span>
      </div>

      <div className="card">
        <span className="pill-badge">STEP 3 • CONNECT 🔗</span>
        <h1 className="section-title">Enter Their Username</h1>
        <p className="subtitle">
          Share your username with your{' '}
          <strong>
            {category === 'couple'
              ? 'partner'
              : category === 'friend'
              ? 'friend'
              : 'family member'}
          </strong>
          , then enter theirs below to unlock their 8 questions!
        </p>

        <div className="share-box">
          <div>
            <small>Your Username</small>
            <p className="share-handle">@{username}</p>
          </div>
          <button type="button" className="btn-secondary" onClick={handleCopy}>
            {copied ? 'Copied ✓' : 'Copy'}
          </button>
        </div>

        <form onSubmit={handleConnect} className="stack">
          <div className="field">
            <label htmlFor="partner-username">Other Person's Username</label>
            <div className="input-prefix-wrap">
              <span className="input-prefix">@</span>
              <input
                id="partner-username"
                type="text"
                placeholder="their_username"
                value={partnerInput}
                onChange={(e) => setPartnerInput(e.target.value)}
                autoComplete="off"
                autoFocus
              />
            </div>
          </div>

          {error && <p className="error-text">{error}</p>}

          <button
            type="submit"
            className="btn-primary"
            disabled={loading || !normalizeUsername(partnerInput)}
          >
            {loading ? 'Finding Quiz...' : 'Start Their Quiz →'}
          </button>
        </form>
      </div>
    </div>
  );
}
