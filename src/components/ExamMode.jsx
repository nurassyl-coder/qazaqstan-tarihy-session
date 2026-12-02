import React, { useState } from 'react';
import { Shuffle, Eye, EyeOff, Sparkles } from 'lucide-react';
import AnswerView from './AnswerView.jsx';
import { ERA_MAP } from '../data/eras.js';

export default function ExamMode({
  items,
  progress,
  bookmarks,
  onSetStatus,
  onToggleBookmark,
}) {
  const [ticketCount, setTicketCount] = useState(1);
  const [drawnIds, setDrawnIds] = useState(() =>
    items.length > 0 ? [items[0].id] : []
  );
  const [revealedIds, setRevealedIds] = useState({});

  const drawRandom = (count = ticketCount) => {
    if (items.length === 0) return;
    const pool = [...items];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const picked = pool.slice(0, Math.min(count, pool.length)).map((q) => q.id);
    setDrawnIds(picked);
    setRevealedIds({});
  };

  const toggleReveal = (id) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const drawnItems = drawnIds
    .map((id) => items.find((q) => q.id === id))
    .filter(Boolean);

  if (items.length === 0) {
    return (
      <div className="exam-wrap">
        <div className="detail-panel">
          Таңдалған сүзгі бойынша сұрақтар табылмады. Басқа кезеңді немесе іздеу сөзін таңдаңыз.
        </div>
      </div>
    );
  }

  return (
    <div className="exam-wrap">
      <div className="exam-controls">
        <div>
          <strong style={{ display: 'block', fontSize: '1rem' }}>
            Емтихан билеті / Өзін-өзі тексеру режимі
          </strong>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Сұрақты оқып, ойша негізгі даталар мен фактілерді еске түсіріңіз, содан кейін жауапты ашыңыз.
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          <button
            type="button"
            className={`filter-chip ${ticketCount === 1 ? 'active' : ''}`}
            onClick={() => {
              setTicketCount(1);
              drawRandom(1);
            }}
          >
            1 сұрақ
          </button>
          <button
            type="button"
            className={`filter-chip ${ticketCount === 3 ? 'active' : ''}`}
            onClick={() => {
              setTicketCount(3);
              drawRandom(3);
            }}
          >
            3 сұрақтық билет
          </button>
          <button
            type="button"
            className="primary-btn"
            onClick={() => drawRandom(ticketCount)}
          >
            <Shuffle size={16} /> Кездейсоқ билет тарту
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {drawnItems.map((item) => {
          const isOpen = !!revealedIds[item.id];
          const era = ERA_MAP[item.era];
          return (
            <div key={item.id} className="detail-panel">
              <div className="detail-top-meta">
                <span className="ticket-badge">
                  <Sparkles size={14} /> № {item.id} сұрақ · {era?.short}
                </span>
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => toggleReveal(item.id)}
                >
                  {isOpen ? <EyeOff size={16} /> : <Eye size={16} />}
                  {isOpen ? 'Жауапты жасыру' : 'Толық жауапты ашу'}
                </button>
              </div>

              <h2 className="detail-question-title" style={{ marginBottom: isOpen ? '16px' : 0 }}>
                {item.question}
              </h2>

              {isOpen && (
                <div style={{ marginTop: '14px' }}>
                  <AnswerView
                    item={item}
                    status={progress[item.id] || 'unseen'}
                    bookmarked={!!bookmarks[item.id]}
                    onSetStatus={onSetStatus}
                    onToggleBookmark={onToggleBookmark}
                    hideNav
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
