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
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { befaMeta } from '../data/befaData';
import { SUBJECT_BY_CODE } from '../data/subjectsCatalog';
import type { OwnerConfig, ScreenId, SubjectCode } from '../types/app';

interface Props {
  activeScreen: ScreenId;
  activeSubject: SubjectCode;
  studentName: string;
  ownerConfig: OwnerConfig;
  breadcrumbs: Array<{ label: string; screen?: ScreenId }>;
  onNavigate: (screen: ScreenId) => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<Props> = ({
  activeScreen,
  activeSubject,
  studentName,
  ownerConfig,
  breadcrumbs,
  onNavigate,
  children,
}) => {
  const zThumb = ownerConfig.customHeroZUrl || '/assets/hero-z-thumb.webp';

  const isBuilt = SUBJECT_BY_CODE.get(activeSubject)?.isFullyBuilt ?? false;

  const navItems: Array<{ id: ScreenId; label: string; icon: React.ReactNode; disabled?: boolean }> = [
    { id: 'subjects', label: 'My Subjects', icon: <Home size={18} /> },
    { id: 'dashboard', label: `${activeSubject} Dashboard`, icon: <Layers size={18} /> },
    { id: 'question-bank', label: 'Question Bank', icon: <BookOpen size={18} />, disabled: !isBuilt },
    { id: 'model-papers', label: 'Model Papers', icon: <FileText size={18} />, disabled: !isBuilt },
    { id: 'revision-desk', label: 'Revision Desk', icon: <Sparkles size={18} />, disabled: !isBuilt },
    { id: 'study-planner', label: 'Study Plan', icon: <CalendarClock size={18} />, disabled: !isBuilt },
    { id: 'my-preparation', label: 'My Preparation', icon: <BarChart3 size={18} />, disabled: !isBuilt },
    { id: 'proof-library', label: 'Proof Library', icon: <Library size={18} /> },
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
      <aside className="shell-sidebar" aria-label="Primary Navigation">
        <button
          type="button"
          className="shell-brand-btn"
          onClick={() => onNavigate('subjects')}
        >
          <img src={zThumb} alt="Legezt Z" className="shell-brand-z" />
          <div>
            <div className="shell-brand-name">Legezt Strategy</div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(240,235,225,0.55)' }}>
              {studentName ? `${studentName} · LR24 V-Sem` : 'LR24 V-Sem Radar'}
            </div>
          </div>
        </button>

        <div className="shell-subject-pill">
          <span>Active Subject</span>
          <span
            style={{
              padding: '2px 8px',
              borderRadius: 6,
              background: 'rgba(43, 107, 77, 0.45)',
              color: '#8cf4c2',
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {activeSubject}
          </span>
        </div>

        <nav className="shell-nav-list">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              disabled={item.disabled}
              title={item.disabled ? `${activeSubject} full bank building next` : undefined}
              className={`shell-nav-item ${isNavActive(item.id) ? 'is-active' : ''}`}
              style={item.disabled ? { opacity: 0.42, cursor: 'not-allowed' } : undefined}
              onClick={() => onNavigate(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="shell-sidebar-footer">
          <div style={{ fontSize: '0.72rem', color: 'rgba(240,235,225,0.52)', display: 'flex', alignItems: 'center', gap: 6, padding: '4px 8px' }}>
            <ShieldCheck size={14} />
            <span>Zero Hallucination Data</span>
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
            <img src={zThumb} alt="Legezt Z" style={{ width: 26, height: 19, objectFit: 'contain' }} />
            <span className="shell-brand-name" style={{ fontSize: '0.98rem' }}>
              Legezt Strategy
            </span>
          </button>

          <div className="mobile-header-actions">
            <button
              type="button"
              className="mobile-icon-btn"
              aria-label="Proof Library"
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
          </div>
        </header>

        {/* Times-Now-style Top Prediction Ticker */}
        {ownerConfig.effects.tickerEnabled && (() => {
          const tickerItems = SUBJECT_BY_CODE.get(activeSubject)?.top5High ?? befaMeta.top5High;
          return (
            <div className="shell-ticker-bar ticker-wrap" aria-label="Top High-Yield Predictions">
              <div className="shell-ticker-tag">
                <span className="live-dot" />
                {activeSubject} LIVE
              </div>
              <div style={{ overflow: 'hidden', flex: 1 }}>
                <div className="ticker-track">
                  {[...tickerItems, ...tickerItems].map((t, idx) => (
                    <span
                      key={`${t.topic}-${idx}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '0 22px',
                        whiteSpace: 'nowrap',
                        color: 'rgba(235, 240, 236, 0.86)',
                      }}
                    >
                      <strong style={{ color: '#7ee8b4', fontFamily: 'var(--font-mono)' }}>
                        {t.unit}{t.marks !== null ? ` · ${t.marks}M` : ''}
                      </strong>
                      <span>{t.topic}</span>
                      <span style={{ opacity: 0.45 }}>|</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}

        {/* Breadcrumb Strip */}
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
        </div>

        <main className="shell-content">{children}</main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
        <button
          type="button"
          className={`mobile-nav-btn ${activeScreen === 'subjects' ? 'is-active' : ''}`}
          onClick={() => onNavigate('subjects')}
        >
          <Home size={18} />
          <span>Subjects</span>
        </button>
        <button
          type="button"
          disabled={!isBuilt}
          style={!isBuilt ? { opacity: 0.42 } : undefined}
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
          disabled={!isBuilt}
          style={!isBuilt ? { opacity: 0.42 } : undefined}
          className={`mobile-nav-btn ${
            activeScreen === 'revision-desk' || activeScreen === 'reference-card' ? 'is-active' : ''
          }`}
          onClick={() => onNavigate('revision-desk')}
        >
          <Sparkles size={18} />
          <span>Revision</span>
        </button>
        <button
          type="button"
          disabled={!isBuilt}
          style={!isBuilt ? { opacity: 0.42 } : undefined}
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
