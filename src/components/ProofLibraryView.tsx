import React, { useState } from 'react';
import { BookOpen, ExternalLink, ShieldAlert } from 'lucide-react';
import { befaMeta, befaPapers } from '../data/befaData';
import { SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import type { SubjectCode } from '../types/app';

interface Props {
  initialSubject?: SubjectCode;
  onOpenPaper: (paperId: string) => void;
}

export const ProofLibraryView: React.FC<Props> = ({
  initialSubject = 'BEFA',
  onOpenPaper,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectCode>(initialSubject);
  const subjectInfo = SUBJECTS_CATALOG.find((s) => s.code === selectedSubject);

  return (
    <section aria-labelledby="proof-library-heading">
      <div style={{ marginBottom: 18 }}>
        <h1
          id="proof-library-heading"
          className="serif-heading"
          style={{ fontSize: 'clamp(1.7rem, 3vw, 2.35rem)', margin: 0 }}
        >
          Proof Library
        </h1>
        <p style={{ margin: '5px 0 0', color: 'var(--app-ink-secondary)', fontSize: '0.92rem' }}>
          Original Lords LR21 question papers extracted verbatim — verify every year, mark and repeat count yourself.
        </p>
      </div>

      {/* Subject Segmented Picker */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {SUBJECTS_CATALOG.map((s) => (
          <button
            key={s.code}
            type="button"
            onClick={() => setSelectedSubject(s.code)}
            className={selectedSubject === s.code ? 'folio-btn-primary' : 'folio-btn-secondary'}
            style={{ padding: '8px 14px', fontSize: '0.84rem' }}
          >
            {s.code}
          </button>
        ))}
      </div>

      {selectedSubject === 'BEFA' ? (
        <>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 14,
              marginBottom: 20,
            }}
          >
            {befaPapers.map((p) => (
              <div
                key={p.id}
                className="folio-card"
                style={{
                  padding: 18,
                  display: 'flex',
                  gap: 14,
                  alignItems: 'center',
                }}
              >
                {/* Classic Bound Paper Book Cover */}
                <div
                  style={{
                    width: 82,
                    height: 112,
                    flexShrink: 0,
                    borderRadius: 7,
                    background: 'linear-gradient(155deg, #efe7d6 0%, #ded2ba 100%)',
                    color: '#1b1e1b',
                    border: '1px solid rgba(27,30,27,0.22)',
                    boxShadow: '3px 5px 12px rgba(0,0,0,0.35), inset 4px 0 6px rgba(0,0,0,0.1)',
                    padding: '10px 8px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    textAlign: 'center',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.68rem', opacity: 0.7 }}>
                    Z
                  </span>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '0.84rem', fontWeight: 600, lineHeight: 1.15 }}>
                    BEFA {p.id}
                    <br />
                    {p.year}
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', opacity: 0.75 }}>
                    {p.category}
                  </span>
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--app-ink-muted)', marginBottom: 4 }}>
                    {p.course_code} · Sem {p.sem} · {p.date}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem', marginBottom: 4 }}>
                    {p.exam}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--app-ink-secondary)', marginBottom: 10 }}>
                    {p.question_count} extracted questions · {p.dept}
                  </div>
                  <button
                    type="button"
                    className="folio-btn-primary"
                    onClick={() => onOpenPaper(p.id)}
                    style={{ padding: '7px 12px', fontSize: '0.8rem' }}
                  >
                    <span>Open original</span>
                    <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Excluded Scanned PDF Transparency Log */}
          {befaMeta.blocked.length > 0 && (
            <div className="folio-card" style={{ padding: 16, fontSize: '0.82rem', color: 'var(--app-ink-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, color: 'var(--app-ink)', marginBottom: 4 }}>
                <ShieldAlert size={16} />
                <span>Blocked / Excluded Image-Only Scan ({befaMeta.blocked.length})</span>
              </div>
              <div>
                <strong>{befaMeta.blocked[0].file}</strong> — {befaMeta.blocked[0].reason}
              </div>
              <div style={{ marginTop: 6, color: 'var(--app-ink-muted)' }}>
                Additional Question Banks &amp; Model Papers match-checked: {befaMeta.impSources.join(' · ')}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="folio-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <BookOpen size={19} />
            <h2 className="serif-heading" style={{ fontSize: '1.3rem', margin: 0 }}>
              {subjectInfo?.name} ({selectedSubject}) — Source Inventory
            </h2>
          </div>
          <p style={{ margin: '0 0 10px', fontSize: '0.88rem', color: 'var(--app-ink-secondary)' }}>
            {subjectInfo?.papersUsed} source papers extracted · {subjectInfo?.questionsExtracted} verbatim questions ·{' '}
            {subjectInfo?.blockedCount} blocked image-only scan(s) excluded honestly.
          </p>
          <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--app-ink-muted)' }}>
            Original flipbook reader for {selectedSubject} papers activates in Phase 2 alongside its full answers.
          </p>
        </div>
      )}
    </section>
  );
};
