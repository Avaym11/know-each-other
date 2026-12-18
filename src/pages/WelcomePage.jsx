import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { CATEGORIES } from '../data/questions';
import { getUserData } from '../services/db';
import shinchanAnim from '../assets/shinchan.json';

const SHINCHAN_SRC = shinchanAnim?.assets?.[0]?.p || '';

export default function WelcomePage() {
  const navigate = useNavigate();
  const { username, setCategory, logout } = useUser();
  const [completedMap, setCompletedMap] = useState({});

  useEffect(() => {
    if (!username) {
      navigate('/');
      return;
    }
    getUserData(username)
      .then((data) => {
        const answers = data?.answers || {};
        setCompletedMap({
          couple: Array.isArray(answers.couple) && answers.couple.length === 8,
          friend: Array.isArray(answers.friend) && answers.friend.length === 8,
          family: Array.isArray(answers.family) && answers.family.length === 8,
        });
      })
      .catch(() => {});
  }, [username, navigate]);

  const handleSelect = (catId) => {
    setCategory(catId);
    navigate(completedMap[catId] ? '/partner' : '/my-answers');
  };

  return (
    <div className="page-shell">
      <div className="top-bar">
        <span className="user-chip">@{username}</span>
        <button type="button" className="btn-ghost" onClick={logout}>
          Switch User
        </button>
      </div>

      <div className="genz-hero">
        <div className="shinchan-stage" aria-label="Animated Shinchan">
          <div className="shinchan-shadow" />
          <span className="shinchan-sparkle sp-1">✦</span>
          <span className="shinchan-sparkle sp-2">✦</span>
          <span className="shinchan-sparkle sp-3">✦</span>
          <img className="shinchan-img" src={SHINCHAN_SRC} alt="Shinchan" />
        </div>
        <span className="sticker sticker-1">✨ VIBE CHECK</span>
        <h1 className="genz-welcome">WELCOME</h1>
        <span className="sticker sticker-2">NO CAP 🫶</span>
        <p className="genz-sub">
          Hey <strong>@{username}</strong>, pick your squad and let's see who
          actually knows you best.
        </p>
      </div>

      <div className="category-grid">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className="category-card"
            style={{ '--cat-accent': cat.accent }}
            onClick={() => handleSelect(cat.id)}
          >
            <div className="cat-top">
              <span className="cat-emoji">{cat.emoji}</span>
              {completedMap[cat.id] && (
                <span className="done-badge">Answers Saved ✓</span>
              )}
            </div>
            <h2>{cat.label}</h2>
            <p>{cat.tagline}</p>
            <span className="cat-cta">
              {completedMap[cat.id] ? 'Enter Partner Username →' : 'Start Quiz Setup →'}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}