import React from 'react';
import {
  BarChart3,
  BookOpen,
  CalendarClock,
  FileText,
  Home,
  Layers,
  Library,
  Settings,
  Sparkles,
} from 'lucide-react';
import { SUBJECTS_CATALOG, SUBJECT_BY_CODE } from '../data/subjectsCatalog';
import type { ScreenId, SubjectCode } from '../types/app';
import { ProfileMenu } from './ProfileMenu';

interface Props {
  activeScreen: ScreenId;
  activeSubject: SubjectCode;
  studentName: string;
  breadcrumbs: Array<{ label: string; screen?: ScreenId }>;
  onNavigate: (screen: ScreenId) => void;
  onSelectSubject: (code: SubjectCode) => void;
  onDisconnectProfile: () => void;
  onRemoveProfile: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<Props> = ({
  activeScreen,
  activeSubject,
  studentName,
  breadcrumbs,
  onNavigate,
  onSelectSubject,
  onDisconnectProfile,
  onRemoveProfile,
  children,
}) => {
  const zThumb = '/assets/hero-z-thumb.webp';
  const subjectMeta = SUBJECT_BY_CODE.get(activeSubject);

  const navItems: Array<{ id: ScreenId; label: string; icon: React.ReactNode }> = [
    { id: 'subjects', label: 'Subjects', icon: <Home size={18} /> },
    { id: 'dashboard', label: 'Overview', icon: <Layers size={18} /> },
    { id: 'question-bank', label: 'Question bank', icon: <BookOpen size={18} /> },
    { id: 'model-papers', label: 'Past papers', icon: <FileText size={18} /> },
    { id: 'revision-desk', label: 'Revision notes', icon: <Sparkles size={18} /> },
    { id: 'study-planner', label: 'Study plan', icon: <CalendarClock size={18} /> },
    { id: 'my-preparation', label: 'Study progress', icon: <BarChart3 size={18} /> },
    { id: 'proof-library', label: 'Sources', icon: <Library size={18} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
  ];

  const isNavActive = (id: ScreenId) => {
    if (id === 'question-bank' && activeScreen === 'answer') return true;
    if (id === 'revision-desk' && activeScreen === 'reference-card') return true;
    if (id === 'proof-library' && activeScreen === 'paper-reader') return true;
    return activeScreen === id;
  };

  return (
    <div className="shell-layout">
      {/* Desktop Left Sidebar */}
      <aside className="shell-sidebar" aria-label="Primary navigation">
        <button
          type="button"
          className="shell-brand-btn"
          onClick={() => onNavigate('subjects')}
        >
          <img src={zThumb} alt="Legezt emblem" className="shell-brand-z" />
          <div>
            <div className="shell-brand-name">Legezt Strategy</div>
            <div style={{ fontSize: '0.74rem', color: 'var(--sidebar-ink-muted)' }}>
              Semester V · LR24
            </div>
          </div>
        </button>

        <ProfileMenu
          studentName={studentName}
          variant="sidebar"
          onOpenSettings={() => onNavigate('settings')}
          onDisconnect={onDisconnectProfile}
          onRemoveProfile={onRemoveProfile}
        />

        <div className="shell-subject-switcher">
          <label
            htmlFor="sidebar-subject-select"
            style={{
              display: 'block',
              fontSize: '0.7rem',
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'var(--sidebar-ink-muted)',
              marginBottom: 6,
            }}
          >
            Active subject
          </label>
          <select
            id="sidebar-subject-select"
            value={activeSubject}
            onChange={(e) => onSelectSubject(e.target.value as SubjectCode)}
            className="shell-subject-select"
          >
            {SUBJECTS_CATALOG.map((s) => (
              <option key={s.code} value={s.code}>
                {s.code} — {s.name}
              </option>
            ))}
          </select>
        </div>

        <nav className="shell-nav-list">
          {navItems.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                className={`shell-nav-item ${active ? 'is-active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="shell-sidebar-footer">
          <div style={{ fontSize: '0.72rem', color: 'var(--sidebar-ink-muted)', padding: '4px 8px', lineHeight: 1.4 }}>
            LR21 Past Papers &amp; LR24 Model Archive
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="shell-main">
        {/* Mobile Top Header */}
        <header className="mobile-header">
          <button
            type="button"
            className="mobile-header-left"
            onClick={() => onNavigate('subjects')}
          >
            <img src={zThumb} alt="Legezt emblem" style={{ width: 26, height: 19, objectFit: 'contain' }} />
            <span className="shell-brand-name" style={{ fontSize: '0.96rem' }}>
              Legezt Strategy
            </span>
          </button>

          <div className="mobile-header-actions">
            <label htmlFor="mobile-subject-select" className="sr-only">
              Select subject
            </label>
            <select
              id="mobile-subject-select"
              value={activeSubject}
              onChange={(e) => onSelectSubject(e.target.value as SubjectCode)}
              className="mobile-subject-select"
            >
              {SUBJECTS_CATALOG.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.code}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="mobile-icon-btn"
              aria-label="Sources"
              onClick={() => onNavigate('proof-library')}
            >
              <Library size={17} />
            </button>
            <button
              type="button"
              className="mobile-icon-btn"
              aria-label="Settings"
              onClick={() => onNavigate('settings')}
            >
              <Settings size={17} />
            </button>
            <ProfileMenu
              studentName={studentName}
              variant="mobile"
              onOpenSettings={() => onNavigate('settings')}
              onDisconnect={onDisconnectProfile}
              onRemoveProfile={onRemoveProfile}
            />
          </div>
        </header>

        {/* Clean Top Breadcrumb + Exam Metadata Strip */}
        <div className="shell-topbar">
          <nav className="shell-breadcrumbs" aria-label="Breadcrumb">
            {breadcrumbs.map((b, i) => (
              <React.Fragment key={`${b.label}-${i}`}>
                {i > 0 && <span aria-hidden="true">/</span>}
                {b.screen ? (
                  <button
                    type="button"
                    className="shell-crumb-btn"
                    onClick={() => onNavigate(b.screen!)}
                  >
                    {b.label}
                  </button>
                ) : (
                  <span style={{ color: 'var(--app-ink)', fontWeight: 600 }}>{b.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          {subjectMeta && (
            <span className="shell-exam-meta">
              {subjectMeta.code} · {subjectMeta.examDate}
            </span>
          )}
        </div>

        <main className="shell-content">{children}</main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <button
          type="button"
          aria-current={activeScreen === 'subjects' ? 'page' : undefined}
          className={`mobile-nav-btn ${activeScreen === 'subjects' ? 'is-active' : ''}`}
          onClick={() => onNavigate('subjects')}
        >
          <Home size={18} />
          <span>Subjects</span>
        </button>
        <button
          type="button"
          aria-current={
            activeScreen === 'question-bank' || activeScreen === 'answer' || activeScreen === 'model-papers'
              ? 'page'
              : undefined
          }
          className={`mobile-nav-btn ${
            activeScreen === 'question-bank' || activeScreen === 'answer' || activeScreen === 'model-papers'
              ? 'is-active'
              : ''
          }`}
          onClick={() => onNavigate('question-bank')}
        >
          <BookOpen size={18} />
          <span>Bank</span>
        </button>
        <button
          type="button"
          aria-current={
            activeScreen === 'revision-desk' || activeScreen === 'reference-card' ? 'page' : undefined
          }
          className={`mobile-nav-btn ${
            activeScreen === 'revision-desk' || activeScreen === 'reference-card' ? 'is-active' : ''
          }`}
          onClick={() => onNavigate('revision-desk')}
        >
          <Sparkles size={18} />
          <span>Notes</span>
        </button>
        <button
          type="button"
          aria-current={
            activeScreen === 'my-preparation' || activeScreen === 'study-planner' ? 'page' : undefined
          }
          className={`mobile-nav-btn ${
            activeScreen === 'my-preparation' || activeScreen === 'study-planner' ? 'is-active' : ''
          }`}
          onClick={() => onNavigate('my-preparation')}
        >
          <BarChart3 size={18} />
          <span>Progress</span>
        </button>
        <button
          type="button"
          aria-current={
            activeScreen === 'settings' || activeScreen === 'proof-library' || activeScreen === 'paper-reader'
              ? 'page'
              : undefined
          }
          className={`mobile-nav-btn ${
            activeScreen === 'settings' || activeScreen === 'proof-library' || activeScreen === 'paper-reader'
              ? 'is-active'
              : ''
          }`}
          onClick={() => onNavigate('settings')}
        >
          <Settings size={18} />
          <span>Settings</span>
        </button>
      </nav>
    </div>
  );
};
