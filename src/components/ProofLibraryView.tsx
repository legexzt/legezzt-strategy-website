import React, { useEffect, useState } from 'react';
import { ExternalLink, FileText, ShieldAlert } from 'lucide-react';
import { befaMeta, befaPapers } from '../data/befaData';
import { getProofPdfsForSubject } from '../data/proofCatalog';
import { SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import type { SubjectCode } from '../types/app';

interface Props {
  initialSubject?: SubjectCode;
  onOpenPaper: (docId: string) => void;
}

export const ProofLibraryView: React.FC<Props> = ({
  initialSubject = 'BEFA',
  onOpenPaper,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectCode>(initialSubject);
  useEffect(() => {
    setSelectedSubject(initialSubject);
  }, [initialSubject]);
  const subjectInfo = SUBJECTS_CATALOG.find((s) => s.code === selectedSubject);
  const pdfDocs = getProofPdfsForSubject(selectedSubject);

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
          Real proof PDFs hosted on S3/CloudFront — open any paper in the flipbook reader with live page-level prediction % overlays.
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

      {/* Real PDF Proof Shelf */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
          gap: 14,
          marginBottom: 20,
        }}
      >
        {pdfDocs.map((doc) => {
          const p1 = doc.pages['1'];
          return (
            <div
              key={doc.id}
              className="folio-card"
              style={{
                padding: 18,
                display: 'flex',
                gap: 14,
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  width: 82,
                  height: 114,
                  flexShrink: 0,
                  borderRadius: 7,
                  background: 'linear-gradient(155deg, #efe7d6 0%, #ded2ba 100%)',
                  color: '#1b1e1b',
                  border: '1px solid rgba(27,30,27,0.22)',
                  boxShadow: '3px 5px 12px rgba(0,0,0,0.35), inset 4px 0 6px rgba(0,0,0,0.1)',
                  padding: '9px 7px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  textAlign: 'center',
                }}
              >
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.68rem', opacity: 0.7 }}>
                  {doc.subject}
                </span>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '0.78rem', fontWeight: 600, lineHeight: 1.15 }}>
                  {doc.title.replace(`${doc.subject} `, '').slice(0, 26)}
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', opacity: 0.8 }}>
                  {doc.pageCount}p PDF
                </span>
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--app-ink-muted)' }}>
                    {doc.pageCount} pages · {doc.kind.replace('-', ' ')}
                  </span>
                  {p1?.topPct !== null && p1?.topPct !== undefined && (
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '1px 6px',
                        borderRadius: 6,
                        background: 'var(--badge-high-bg)',
                        color: 'var(--badge-high-ink)',
                      }}
                    >
                      {p1.topPct}% radar
                    </span>
                  )}
                </div>

                <div style={{ fontWeight: 700, fontSize: '0.94rem', marginBottom: 4 }}>
                  {doc.title}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--app-ink-secondary)', marginBottom: 10 }}>
                  {doc.subtitle}
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="folio-btn-primary"
                    onClick={() => onOpenPaper(doc.id)}
                    style={{ padding: '7px 12px', fontSize: '0.8rem' }}
                  >
                    <span>Open original</span>
                    <ExternalLink size={14} />
                  </button>
                  <a
                    href={doc.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="folio-btn-secondary"
                    style={{ padding: '7px 10px', fontSize: '0.78rem', textDecoration: 'none' }}
                  >
                    <FileText size={13} />
                    <span>PDF</span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Honest LR21 Paper Sources & Blocked Scan Transparency */}
      <div className="folio-card" style={{ padding: 16, fontSize: '0.82rem', color: 'var(--app-ink-secondary)' }}>
        <div style={{ fontWeight: 700, color: 'var(--app-ink)', marginBottom: 6 }}>
          {selectedSubject} Prediction Provenance ({subjectInfo?.papersUsed ?? 0} papers · {subjectInfo?.questionsExtracted ?? 0} extracted Qs)
        </div>
        {selectedSubject === 'BEFA' ? (
          <>
            <div style={{ marginBottom: 6 }}>
              LR21 Exam Archive: {befaPapers.map((p) => `${p.id} (${p.year} ${p.category})`).join(' · ')}
            </div>
            {befaMeta.blocked.length > 0 && (
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 7, color: 'var(--app-ink-muted)', marginTop: 6 }}>
                <ShieldAlert size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  Excluded scanned image PDF: <strong>{befaMeta.blocked[0].file}</strong> — {befaMeta.blocked[0].reason}
                </span>
              </div>
            )}
          </>
        ) : (
          <div>
            {subjectInfo?.honestLimits.join(' · ')}
          </div>
        )}
      </div>
    </section>
  );
};
