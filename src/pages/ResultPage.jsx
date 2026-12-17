import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ScoreCard from '../components/ScoreCard';
import { useUser } from '../context/UserContext';
import { getResultOutcome } from '../data/resultMessages';
import { subscribeToRoom } from '../services/db';

export default function ResultPage() {
  const navigate = useNavigate();
  const { username, category, partnerUsername, roomId, clearMatch } = useUser();
  const [room, setRoom] = useState(null);

  useEffect(() => {
    if (!username || !partnerUsername || !roomId) {
      navigate('/welcome');
      return;
    }

    const unsub = subscribeToRoom(roomId, (data) => {
      if (!data?.done?.[username] || !data?.done?.[partnerUsername]) {
        navigate('/waiting');
        return;
      }
      setRoom(data);
    });

    return () => unsub();
  }, [username, partnerUsername, roomId, navigate]);

  if (!room) {
    return (
      <div className="page-shell">
        <div className="card center-box">
          <p className="subtitle">Unlocking your scores...</p>
        </div>
      </div>
    );
  }

  const myScore = room.scores?.[username] ?? 0;
  const partnerScore = room.scores?.[partnerUsername] ?? 0;
  const outcome = getResultOutcome(category, myScore, partnerScore, roomId);

  const handlePlayAgain = () => {
    clearMatch();
    navigate('/welcome');
  };

  return (
    <div className="page-shell">
      <div className="card result-card">
        <div className="result-badge">{outcome.badge}</div>
        <span className="pill-badge">{category.toUpperCase()} RESULT</span>
        <h1 className="section-title">{outcome.headline}</h1>

        <div className="scores-grid">
          <ScoreCard name={username} score={myScore} total={8} isYou />
          <ScoreCard name={partnerUsername} score={partnerScore} total={8} />
        </div>

        <div className={`result-message-box outcome-${outcome.type}`}>
          <p>{outcome.message}</p>
        </div>

        <div className="nav-actions center-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={handlePlayAgain}
          >
            Play Another Category ✨
          </button>
        </div>
      </div>
    </div>
  );
}
