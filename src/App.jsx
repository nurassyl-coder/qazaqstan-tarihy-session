import React, { useEffect, useMemo, useState } from 'react';
import {
  Landmark,
  BookOpen,
  Shuffle,
  CalendarClock,
  Search,
  X,
  Sun,
  Moon,
  Printer,
  Library,
  Star,
  ListFilter,
} from 'lucide-react';
import { ALL_QUESTIONS } from './data/questions.js';
import { ERAS, ERA_MAP } from './data/eras.js';
import { UNIVERSITY_META } from './data/bibliography.js';
import AnswerView from './components/AnswerView.jsx';
import ExamMode from './components/ExamMode.jsx';
import CheatsheetMode from './components/CheatsheetMode.jsx';
import BibliographyModal from './components/BibliographyModal.jsx';

const STORAGE_PROGRESS = 'tarih_session_progress_v1';
const STORAGE_BOOKMARKS = 'tarih_session_bookmarks_v1';
const STORAGE_THEME = 'tarih_session_theme_v1';

export default function App() {
  const [mode, setMode] = useState('study'); // 'study' | 'exam' | 'cheatsheet'
  const [era, setEra] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'unseen' | 'review' | 'mastered' | 'bookmarked'
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(1);
  const [showBib, setShowBib] = useState(false);
  const [mobileListOpen, setMobileListOpen] = useState(true);

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_THEME) || 'light';
    } catch {
      return 'light';
    }
  });

  const [progress, setProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_PROGRESS) || '{}');
    } catch {
      return {};
    }
  });

  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_BOOKMARKS) || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(progress));
    } catch {}
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(bookmarks));
    } catch {}
  }, [bookmarks]);

  const setQuestionStatus = (id, nextStatus) => {
    setProgress((prev) => {
      const next = { ...prev };
      if (nextStatus === 'unseen') {
        delete next[id];
      } else {
        next[id] = nextStatus;
      }
      return next;
    });
  };

  const toggleBookmark = (id) => {
    setBookmarks((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id];
      else next[id] = true;
      return next;
    });
  };

  const filteredQuestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_QUESTIONS.filter((item) => {
      if (era !== 'all' && item.era !== era) return false;

      const st = progress[item.id] || 'unseen';
      if (statusFilter === 'bookmarked' && !bookmarks[item.id]) return false;
      if (
        statusFilter !== 'all' &&
        statusFilter !== 'bookmarked' &&
        st !== statusFilter
      ) {
        return false;
      }

      if (!q) return true;
      if (String(item.id) === q) return true;
      if (item.question.toLowerCase().includes(q)) return true;
      if (item.summary.toLowerCase().includes(q)) return true;
      if (item.terms?.some((t) => t.toLowerCase().includes(q))) return true;
      if (
        item.dates?.some(
          (d) =>
            d.year.toLowerCase().includes(q) ||
            d.event.toLowerCase().includes(q)
        )
      ) {
        return true;
      }
      if (
        item.sections?.some(
          (s) =>
            s.heading.toLowerCase().includes(q) ||
            (s.content && s.content.toLowerCase().includes(q)) ||
            s.bullets?.some((b) => b.toLowerCase().includes(q))
        )
      ) {
        return true;
      }
      return false;
    });
  }, [era, statusFilter, query, progress, bookmarks]);

  const activeItem = useMemo(() => {
    return (
      filteredQuestions.find((q) => q.id === selectedId) ||
      filteredQuestions[0] ||
      null
    );
  }, [filteredQuestions, selectedId]);

  const activeIndex = activeItem
    ? filteredQuestions.findIndex((q) => q.id === activeItem.id)
    : -1;

  const stats = useMemo(() => {
    let mastered = 0;
    let review = 0;
    let bookmarkedCount = 0;
    for (const q of ALL_QUESTIONS) {
      if (progress[q.id] === 'mastered') mastered++;
      else if (progress[q.id] === 'review') review++;
      if (bookmarks[q.id]) bookmarkedCount++;
    }
    const total = ALL_QUESTIONS.length;
    const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
    return {
      total,
      mastered,
      review,
      unseen: total - mastered - review,
      bookmarkedCount,
      pct,
    };
  }, [progress, bookmarks]);

  const handleOpenFromCheat = (id) => {
    setSelectedId(id);
    setEra('all');
    setStatusFilter('all');
    setQuery('');
    setMode('study');
  };

  return (
    <div>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-emblem">
              <Landmark size={22} />
            </div>
            <div>
              <h1 className="brand-title">
                Қазақстан тарихы — Сессияға дайындық ({ALL_QUESTIONS.length} сұрақ)
              </h1>
              <p className="brand-sub">{UNIVERSITY_META.university} · Көкшетау – 2026</p>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="mode-tabs">
              <button
                type="button"
                className={`mode-tab ${mode === 'study' ? 'active' : ''}`}
                onClick={() => setMode('study')}
              >
                <BookOpen size={15} /> Конспект
              </button>
              <button
                type="button"
                className={`mode-tab ${mode === 'exam' ? 'active' : ''}`}
                onClick={() => setMode('exam')}
              >
                <Shuffle size={15} /> Билет / Тест
              </button>
              <button
                type="button"
                className={`mode-tab ${mode === 'cheatsheet' ? 'active' : ''}`}
                onClick={() => setMode('cheatsheet')}
              >
                <CalendarClock size={15} /> Даталар мен терминдер
              </button>
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setShowBib(true)}
            >
              <Library size={15} /> Әдебиеттер
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => window.print()}
              title="Басып шығару"
            >
              <Printer size={15} />
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              title="Тақырыпты ауыстыру"
            >
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
            </button>
          </div>
        </div>
      </header>

      <section className="controls-bar">
        <div className="progress-card">
          <div className="progress-stats">
            <span className="stat-pill">
              <span className="stat-dot" style={{ background: 'var(--success)' }} />
              Дайын: {stats.mastered}
            </span>
            <span className="stat-pill">
              <span className="stat-dot" style={{ background: 'var(--warn)' }} />
              Қайталау: {stats.review}
            </span>
            <span className="stat-pill">
              <span className="stat-dot" style={{ background: 'var(--border)' }} />
              Қалғаны: {stats.unseen}
            </span>
            <span className="stat-pill">
              <Star size={14} color="var(--accent)" />
              Таңдаулы: {stats.bookmarkedCount}
            </span>
          </div>

          <div className="progress-track-wrap">
            <div className="progress-track">
              <div
                className="progress-fill-mastered"
                style={{ width: `${(stats.mastered / stats.total) * 100}%` }}
              />
              <div
                className="progress-fill-review"
                style={{ width: `${(stats.review / stats.total) * 100}%` }}
              />
            </div>
            <span className="progress-pct">{stats.pct}%</span>
          </div>
        </div>

        <div className="filter-row">
          <div className="search-box">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Сұрақ нөмірі (мысалы 27), дата (1986, 2026), тұлға немесе термин бойынша іздеу..."
            />
            {query && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setQuery('')}
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="status-filter-group">
            {[
              { id: 'all', label: 'Барлығы' },
              { id: 'unseen', label: 'Оқылмаған' },
              { id: 'review', label: 'Қайталау' },
              { id: 'mastered', label: 'Дайын' },
              { id: 'bookmarked', label: '★ Таңдаулы' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-chip ${statusFilter === f.id ? 'active' : ''}`}
                onClick={() => setStatusFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="era-row">
          {ERAS.map((e) => (
            <button
              key={e.id}
              type="button"
              className={`era-pill ${era === e.id ? 'active' : ''}`}
              onClick={() => setEra(e.id)}
            >
              <span>{e.label}</span>
              <span className="era-range">{e.range}</span>
            </button>
          ))}
        </div>
      </section>

      <main className="main-wrap">
        {mode === 'study' && (
          <>
            <div style={{ marginBottom: 12 }}>
              <button
                type="button"
                className="icon-btn mobile-list-toggle"
                onClick={() => setMobileListOpen((o) => !o)}
              >
                <ListFilter size={15} />
                {mobileListOpen ? 'Сұрақтар тізімін жасыру' : `Сұрақтар тізімін ашу (${filteredQuestions.length})`}
              </button>
            </div>

            <div className="split-layout">
              <aside
                className={`question-list-panel ${!mobileListOpen ? 'mobile-hidden' : ''}`}
              >
                <div className="list-header">
                  <span>Сұрақтар тізімі</span>
                  <span>{filteredQuestions.length} / {ALL_QUESTIONS.length}</span>
                </div>
                <div className="question-list-scroll">
                  {filteredQuestions.length === 0 ? (
                    <div style={{ padding: 16, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                      Іздеу нәтижесі табылмады.
                    </div>
                  ) : (
                    filteredQuestions.map((q) => {
                      const st = progress[q.id];
                      const isActive = activeItem?.id === q.id;
                      const eraMeta = ERA_MAP[q.era];
                      return (
                        <button
                          key={q.id}
                          type="button"
                          className={`q-item ${isActive ? 'active' : ''}`}
                          onClick={() => setSelectedId(q.id)}
                        >
                          <span className="q-num">{q.id}</span>
                          <div className="q-item-body">
                            <div className="q-item-title">{q.question}</div>
                            <div className="q-item-meta">
                              <span>{eraMeta?.short}</span>
                              {st === 'mastered' && (
                                <span className="status-badge-mini mastered">Дайын</span>
                              )}
                              {st === 'review' && (
                                <span className="status-badge-mini review">Қайталау</span>
                              )}
                              {bookmarks[q.id] && <span>★</span>}
                            </div>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </aside>

              <div>
                {activeItem ? (
                  <AnswerView
                    item={activeItem}
                    status={progress[activeItem.id] || 'unseen'}
                    bookmarked={!!bookmarks[activeItem.id]}
                    onSetStatus={setQuestionStatus}
                    onToggleBookmark={toggleBookmark}
                    hasPrev={activeIndex > 0}
                    hasNext={activeIndex >= 0 && activeIndex < filteredQuestions.length - 1}
                    onPrev={() => {
                      if (activeIndex > 0) setSelectedId(filteredQuestions[activeIndex - 1].id);
                    }}
                    onNext={() => {
                      if (activeIndex < filteredQuestions.length - 1) {
                        setSelectedId(filteredQuestions[activeIndex + 1].id);
                      }
                    }}
                  />
                ) : (
                  <div className="detail-panel">
                    Таңдалған сүзгі бойынша сұрақ табылмады.
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {mode === 'exam' && (
          <ExamMode
            items={filteredQuestions}
            progress={progress}
            bookmarks={bookmarks}
            onSetStatus={setQuestionStatus}
            onToggleBookmark={toggleBookmark}
          />
        )}

        {mode === 'cheatsheet' && (
          <CheatsheetMode
            items={filteredQuestions}
            onOpenQuestion={handleOpenFromCheat}
          />
        )}
      </main>

      {showBib && <BibliographyModal onClose={() => setShowBib(false)} />}
    </div>
  );
}
