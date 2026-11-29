import React, { useState } from 'react';
import { ArrowRight, BookOpen, Calendar, LayoutGrid, List } from 'lucide-react';
import { SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import type { SubjectCode } from '../types/app';
import { SubjectArtwork } from './SubjectArtwork';

interface Props {
  studentName: string;
  onSelectSubject: (code: SubjectCode) => void;
}

export const SubjectCoversView: React.FC<Props> = ({
  studentName,
  onSelectSubject,
}) => {
  const [layoutMode, setLayoutMode] = useState<'grid' | 'list'>('grid');

  return (
    <section aria-labelledby="subjects-heading">
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
          marginBottom: 24,
        }}
      >
        <div>
          <p
            style={{
              margin: '0 0 6px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--app-ink-muted)',
            }}
          >
            {studentName ? `${studentName} · B.E. Semester V` : 'Lords B.E. Semester V · LR24'}
          </p>
          <h1
            id="subjects-heading"
            className="serif-heading"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.45rem)', margin: 0 }}
          >
            Subjects
          </h1>
          <p style={{ margin: '6px 0 0', color: 'var(--app-ink-secondary)', fontSize: '0.96rem', maxWidth: '64ch' }}>
            Select a subject to study verified question banks, archived past papers, formulas, and revision notes.
          </p>
        </div>

        <div
          role="group"
          aria-label="Subject layout"
          style={{
            display: 'inline-flex',
            borderRadius: 10,
            border: '1px solid var(--app-border-strong)',
            background: 'var(--app-surface)',
            padding: 4,
            gap: 4,
          }}
        >
          <button
            type="button"
            aria-pressed={layoutMode === 'grid'}
            onClick={() => setLayoutMode('grid')}
            style={{
              border: 'none',
              borderRadius: 8,
              padding: '8px 12px',
              minHeight: 38,
              background: layoutMode === 'grid' ? 'var(--action-primary)' : 'transparent',
              color: layoutMode === 'grid' ? 'var(--action-primary-ink)' : 'var(--app-ink-secondary)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <LayoutGrid size={15} />
            <span>Grid view</span>
          </button>
          <button
            type="button"
            aria-pressed={layoutMode === 'list'}
            onClick={() => setLayoutMode('list')}
            style={{
              border: 'none',
              borderRadius: 8,
              padding: '8px 12px',
              minHeight: 38,
              background: layoutMode === 'list' ? 'var(--action-primary)' : 'transparent',
              color: layoutMode === 'list' ? 'var(--action-primary-ink)' : 'var(--app-ink-secondary)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <List size={15} />
            <span>List view</span>
          </button>
        </div>
      </div>

      <div className={layoutMode === 'grid' ? 'subject-covers-grid' : 'subject-covers-list'}>
        {SUBJECTS_CATALOG.map((subj) => (
          <button
            key={subj.code}
            type="button"
            className="subject-cover-card"
            onClick={() => onSelectSubject(subj.code)}
          >
            <div className="subject-cover-info">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 8,
                  flexWrap: 'wrap',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  color: 'rgba(241, 238, 229, 0.78)',
                }}
              >
                <span style={{ fontWeight: 700, color: '#83C6A6' }}>{subj.code}</span>
                <span aria-hidden="true">·</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Calendar size={12} />
                  {subj.examDate}
                </span>
              </div>

              <h2
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.48rem',
                  fontWeight: 500,
                  color: '#F1EEE5',
                  lineHeight: 1.2,
                }}
              >
                {subj.name}
              </h2>

              <p
                style={{
                  margin: '8px 0 14px',
                  fontSize: '0.84rem',
                  color: 'rgba(241, 238, 229, 0.76)',
                  lineHeight: 1.45,
                }}
              >
                {subj.papersUsed} archived paper{subj.papersUsed === 1 ? '' : 's'} · {subj.questionsExtracted} extracted past Qs
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 8,
                  fontSize: '0.8rem',
                  color: 'rgba(241, 238, 229, 0.88)',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <BookOpen size={13} />
                  {subj.unitCount} units
                </span>
                <span aria-hidden="true">·</span>
                <span>{subj.topicCount} syllabus topics</span>
                <span aria-hidden="true">·</span>
                <span>{subj.bankQuestionCount} bank questions</span>
                <ArrowRight size={15} style={{ marginLeft: 'auto', opacity: 0.85 }} />
              </div>
            </div>

            <div className="subject-cover-art">
              <SubjectArtwork code={subj.code} />
            </div>
          </button>
        ))}
      </div>

      {/* Honest Data Boundary Banner */}
      <div
        className="folio-card"
        style={{
          marginTop: 22,
          padding: '15px 18px',
          fontSize: '0.86rem',
          color: 'var(--app-ink-secondary)',
          lineHeight: 1.55,
        }}
      >
        <strong style={{ color: 'var(--app-ink)' }}>Archive scope:</strong> Dec 2026 is the first LR24 Semester V SEE sitting. Topic priority tiers and backtest figures are computed strictly from extracted Lords LR21 papers (2023–2025) and official faculty question banks — descriptive historical patterns only, never an exam guarantee.
      </div>
    </section>
  );
};
