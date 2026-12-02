import React from 'react';
import {
  Calendar,
  Tag,
  CheckCircle2,
  RotateCcw,
  Star,
  ChevronLeft,
  ChevronRight,
  Globe,
} from 'lucide-react';
import { ERA_MAP } from '../data/eras.js';

export default function AnswerView({
  item,
  status,
  bookmarked,
  onSetStatus,
  onToggleBookmark,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  hideNav = false,
}) {
  if (!item) return null;
  const era = ERA_MAP[item.era];

  return (
    <article className="detail-panel">
      <div className="detail-top-meta">
        <span className="ticket-badge">
          <span>№ {item.id} билет</span>
          {era && <span>· {era.short}</span>}
        </span>

        <div className="detail-actions">
          <button
            type="button"
            className={`action-btn ${status === 'mastered' ? 'active-mastered' : ''}`}
            onClick={() => onSetStatus(item.id, status === 'mastered' ? 'unseen' : 'mastered')}
          >
            <CheckCircle2 size={15} />
            Дайынмын
          </button>

          <button
            type="button"
            className={`action-btn ${status === 'review' ? 'active-review' : ''}`}
            onClick={() => onSetStatus(item.id, status === 'review' ? 'unseen' : 'review')}
          >
            <RotateCcw size={15} />
            Қайталау
          </button>

          <button
            type="button"
            className={`action-btn ${bookmarked ? 'active-star' : ''}`}
            onClick={() => onToggleBookmark(item.id)}
            title="Таңдаулыға қосу"
          >
            <Star size={15} fill={bookmarked ? 'currentColor' : 'none'} />
            Таңдаулы
          </button>
        </div>
      </div>

      <h2 className="detail-question-title">{item.question}</h2>

      <div className="summary-callout">
        <div className="summary-label">Емтихандық негізгі түйін</div>
        <p className="summary-text">{item.summary}</p>
      </div>

      <div className="chips-grid">
        {item.dates?.length > 0 && (
          <div className="info-box">
            <h3 className="info-box-title">
              <Calendar size={14} /> Негізгі даталар мен кезеңдер
            </h3>
            <div className="date-list">
              {item.dates.map((d, idx) => (
                <div className="date-row" key={idx}>
                  <span className="date-year">{d.year}</span>
                  <span>{d.event}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {item.terms?.length > 0 && (
          <div className="info-box">
            <h3 className="info-box-title">
              <Tag size={14} /> Негізгі ұғымдар мен тұлғалар
            </h3>
            <div className="term-chips">
              {item.terms.map((t, idx) => (
                <span className="term-chip" key={idx}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="answer-sections">
        {item.sections.map((sec, idx) => (
          <section className="answer-section" key={idx}>
            <h3 className="section-heading">{sec.heading}</h3>
            {sec.content && <p className="section-text">{sec.content}</p>}
            {sec.bullets?.length > 0 && (
              <ul className="section-bullets">
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {item.sources?.length > 0 && (
        <div className="sources-footer">
          <Globe size={14} />
          <span>Тексерілген дереккөздер:</span>
          {item.sources.map((src, i) => (
            <span className="source-tag" key={i}>
              {src}
            </span>
          ))}
        </div>
      )}

      {!hideNav && (
        <div className="detail-nav">
          <button
            type="button"
            className="nav-btn"
            disabled={!hasPrev}
            onClick={onPrev}
          >
            <ChevronLeft size={16} /> Алдыңғы сұрақ
          </button>

          <button
            type="button"
            className="nav-btn"
            disabled={!hasNext}
            onClick={onNext}
          >
            Келесі сұрақ <ChevronRight size={16} />
          </button>
        </div>
      )}
    </article>
  );
}
