import React from 'react';

export default function ProgressBar({ current, total, label }) {
  const percent = Math.round((current / total) * 100);

  return (
    <div className="progress-wrap">
      <div className="progress-header">
        <span>{label || `Question ${current} of ${total}`}</span>
        <span>{percent}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
