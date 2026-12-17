import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { subscribeToRoom } from '../services/db';

export default function WaitingPage() {
  const navigate = useNavigate();
  const { username, partnerUsername, roomId } = useUser();
  const [room, setRoom] = useState(null);

  useEffect(() => {
    if (!username || !partnerUsername || !roomId) {
      navigate('/welcome');
      return;
    }

    const unsub = subscribeToRoom(roomId, (data) => {
      setRoom(data);
      if (data?.done?.[username] && data?.done?.[partnerUsername]) {
        navigate('/result');
      }
    });

    return () => unsub();
  }, [username, partnerUsername, roomId, navigate]);

  const myDone = Boolean(room?.done?.[username]);
  const partnerDone = Boolean(room?.done?.[partnerUsername]);

  return (
    <div className="page-shell">
      <div className="card center-box">
        <div className="pulse-icon">🔒</div>
        <h1 className="section-title">Results Are Locked!</h1>
        <p className="subtitle">
          You finished your quiz! As soon as <strong>@{partnerUsername}</strong>{' '}
          finishes answering yours, both devices will unlock the results at the
          exact same time.
        </p>

        <div className="status-row">
          <div className={`player-status ${myDone ? 'ready' : ''}`}>
            <span>@{username}</span>
            <strong>{myDone ? 'Done ✓' : 'In progress...'}</strong>
          </div>
          <div className={`player-status ${partnerDone ? 'ready' : ''}`}>
            <span>@{partnerUsername}</span>
            <strong>{partnerDone ? 'Done ✓' : 'Waiting... ⏳'}</strong>
          </div>
        </div>

        <p className="muted-note">
          Keep this page open—it updates live automatically.
        </p>
      </div>
    </div>
  );
}
