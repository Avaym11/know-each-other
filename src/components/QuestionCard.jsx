import React from 'react';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuestionCard({
  questionText,
  options,
  selectedOption,
  onSelect,
}) {
  return (
    <div className="question-card">
      <h2 className="question-title">{questionText}</h2>
      <div className="options-grid">
        {options.map((opt, idx) => {
          const isSelected = selectedOption === opt;
          return (
            <button
              key={`${idx}-${opt}`}
              type="button"
              className={`option-btn ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelect(opt)}
            >
              <span className="option-letter">{LETTERS[idx]}</span>
              <span className="option-text">{opt}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
