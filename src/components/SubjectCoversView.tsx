import React, { useState } from 'react';
import { ArrowRight, BookOpen, Calendar, LayoutGrid, List } from 'lucide-react';
import { SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import type { OwnerConfig, SubjectCode } from '../types/app';
import { SubjectArtwork } from './SubjectArtwork';

interface Props {
  studentName: string;
  ownerConfig: OwnerConfig;
  onSelectSubject: (code: SubjectCode) => void;
}

export const SubjectCoversView: React.FC<Props> = ({
  studentName,
  ownerConfig,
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
          marginBottom: 22,
        }}
      >
        <div>
          <p
            style={{
              margin: '0 0 6px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--app-ink-muted)',
            }}
          >
            {studentName ? `Welcome back, ${studentName}` : 'Lords B.E. V-Sem LR24'}
          </p>
          <h1
            id="subjects-heading"
            className="serif-heading"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', margin: 0 }}
          >
            Your subjects
          </h1>
          <p style={{ margin: '6px 0 0', color: 'var(--app-ink-secondary)', fontSize: '0.94rem' }}>
            Your study space for Dec 2026 predictions, unit banks, model papers and revision.
          </p>
        </div>

        {/* Desktop Grid / List view switcher */}
        <div
          style={{
            display: 'inline-flex',
            borderRadius: 10,
            border: '1px solid var(--app-border)',
            background: 'var(--app-surface)',
            padding: 3,
            gap: 4,
          }}
        >
          <button
            type="button"
            aria-label="Grid covers view"
            onClick={() => setLayoutMode('grid')}
            style={{
              border: 'none',
              borderRadius: 8,
              padding: '7px 11px',
              background: layoutMode === 'grid' ? 'var(--action-primary)' : 'transparent',
              color: layoutMode === 'grid' ? 'var(--action-primary-ink)' : 'var(--app-ink-secondary)',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <LayoutGrid size={16} />
          </button>
          <button
            type="button"
            aria-label="List covers view"
            onClick={() => setLayoutMode('list')}
            style={{
              border: 'none',
              borderRadius: 8,
              padding: '7px 11px',
              background: layoutMode === 'list' ? 'var(--action-primary)' : 'transparent',
              color: layoutMode === 'list' ? 'var(--action-primary-ink)' : 'var(--app-ink-secondary)',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <List size={16} />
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
                  gap: 8,
                  marginBottom: 8,
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: 999,
                    background: subj.isFullyBuilt
                      ? 'rgba(110, 247, 189, 0.16)'
                      : 'rgba(255, 255, 255, 0.1)',
                    color: subj.isFullyBuilt ? '#7ee8b4' : '#d5dbd5',
                    border: subj.isFullyBuilt
                      ? '1px solid rgba(110, 247, 189, 0.35)'
                      : '1px solid rgba(255,255,255,0.14)',
                  }}
                >
                  {subj.isFullyBuilt ? 'PHASE 1 READY' : 'PHASE 2 PREVIEW'}
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: '0.75rem',
                    color: 'rgba(240, 235, 225, 0.68)',
                  }}
                >
                  <Calendar size={12} />
                  {subj.examDate}
                </span>
              </div>

              <h2
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.55rem',
                  fontWeight: 500,
                  color: '#f5efe4',
                }}
              >
                {subj.code === 'BEFA' ? 'BEFA' : subj.name}
              </h2>
              <p
                style={{
                  margin: '4px 0 14px',
                  fontSize: '0.86rem',
                  color: 'rgba(240, 235, 225, 0.72)',
                  lineHeight: 1.4,
                }}
              >
                {subj.code === 'BEFA' ? subj.name : `${subj.code} · Core V-Sem Paper`}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                  fontSize: '0.78rem',
                  color: 'rgba(240, 235, 225, 0.84)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <BookOpen size={13} />
                  {subj.unitCount} Units
                </span>
                <span>·</span>
                <span>{subj.topicCount} Topics</span>
                <span>·</span>
                <span>{subj.questionsExtracted} Past Qs</span>
                <ArrowRight size={14} style={{ marginLeft: 'auto', opacity: 0.78 }} />
              </div>
            </div>

            <div className="subject-cover-art">
              <SubjectArtwork
                code={subj.code}
                customBefaUrl={ownerConfig.customBefaCoverUrl}
              />
            </div>
          </button>
        ))}
      </div>

      {/* Honest Data Boundary Banner */}
      <div
        className="folio-card"
        style={{
          marginTop: 22,
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          flexWrap: 'wrap',
          fontSize: '0.84rem',
          color: 'var(--app-ink-secondary)',
        }}
      >
        <span>
          <strong>Honest scope:</strong> Dec 2026 is the first LR24 V-sem SEE. Predictions come strictly from Lords LR21 papers (2023–2025) &amp; verified question banks — pattern-based radar, never a guarantee.
        </span>
      </div>
    </section>
  );
};
