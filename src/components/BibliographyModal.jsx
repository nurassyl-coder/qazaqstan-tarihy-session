import React from 'react';
import { X, BookOpen, Globe } from 'lucide-react';
import { BIBLIOGRAPHY, UNIVERSITY_META } from '../data/bibliography.js';

export default function BibliographyModal({ onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2 style={{ margin: 0, fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookOpen size={20} /> Әдебиеттер мен дереккөздер тізімі
          </h2>
          <button type="button" className="icon-btn" onClick={onClose}>
            <X size={16} /> Жабу
          </button>
        </div>

        <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: 0 }}>
          {UNIVERSITY_META.ministry} · {UNIVERSITY_META.university} · {UNIVERSITY_META.department}
        </p>

        <h3 className="section-heading">Негізгі әдебиеттер (бағдарлама бойынша)</h3>
        <ul className="section-bullets" style={{ marginBottom: 18 }}>
          {BIBLIOGRAPHY.primary.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

        <h3 className="section-heading">Қосымша әдебиеттер</h3>
        <ul className="section-bullets" style={{ marginBottom: 18 }}>
          {BIBLIOGRAPHY.secondary.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

        <h3 className="section-heading" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Globe size={16} /> Фактілер тексерілген интернет-дереккөздер
        </h3>
        <ul className="section-bullets">
          {BIBLIOGRAPHY.webSources.map((src, i) => (
            <li key={i}>
              <strong>{src.name}</strong> — {src.desc}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
