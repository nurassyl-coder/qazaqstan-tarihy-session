import React from 'react';
import { Calendar, ArrowUpRight } from 'lucide-react';
import { ERA_MAP } from '../data/eras.js';

export default function CheatsheetMode({ items, onOpenQuestion }) {
  return (
    <div className="cheatsheet-grid">
      {items.map((item) => {
        const era = ERA_MAP[item.era];
        return (
          <div className="cheat-card" key={item.id}>
            <div className="cheat-card-head">
              <span className="ticket-badge">
                № {item.id} · {era?.short}
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => onOpenQuestion(item.id)}
                style={{ padding: '4px 9px', fontSize: '0.78rem' }}
              >
                Толық <ArrowUpRight size={13} />
              </button>
            </div>

            <h3 className="cheat-title">{item.question}</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: '0 0 10px' }}>
              {item.summary}
            </p>

            {item.dates?.length > 0 && (
              <div className="date-list" style={{ marginBottom: '10px' }}>
                {item.dates.map((d, idx) => (
                  <div className="date-row" key={idx} style={{ fontSize: '0.82rem' }}>
                    <span className="date-year">
                      <Calendar size={11} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                      {d.year}
                    </span>
                    <span>{d.event}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="term-chips">
              {item.terms?.slice(0, 6).map((t, idx) => (
                <span className="term-chip" key={idx} style={{ fontSize: '0.76rem' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
