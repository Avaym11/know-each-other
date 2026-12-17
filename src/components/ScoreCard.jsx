import React from 'react';

export default function ScoreCard({ name, score, total = 8, isYou = false }) {
  return (
    <div className={`score-card ${isYou ? 'score-card-you' : ''}`}>
      <span className="score-tag">{isYou ? 'YOU' : 'THEM'}</span>
      <p className="score-username">@{name}</p>
      <div className="score-number">
        <span>{score ?? 0}</span>
        <small>/{total}</small>
      </div>
    </div>
  );
}
