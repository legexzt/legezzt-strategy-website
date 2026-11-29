import React, { useEffect, useState } from 'react';
import { ExternalLink, FileText, ShieldAlert } from 'lucide-react';
import { befaPapers } from '../data/befaData';
import { getProofPdfsForSubject } from '../data/proofCatalog';
import { SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import type { SubjectCode } from '../types/app';

interface Props {
  initialSubject?: SubjectCode;
  onOpenPaper: (docId: string) => void;
}

function formatDocCategory(id: string, kind: string): string {
  if (id.includes('see-official') || id.includes('see-set')) return 'Official LR24 model paper';
  if (kind === 'model-paper') return 'Legezt practice model paper';
  if (kind === 'solved-book') return 'Legezt solved practice book';
  return 'Faculty question bank';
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
    <section aria-labelledby="sources-heading">
      <div style={{ marginBottom: 18 }}>
        <h1
          id="sources-heading"
          className="serif-heading"
          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', margin: 0 }}
        >
          Sources
        </h1>
        <p style={{ margin: '6px 0 0', color: 'var(--app-ink-secondary)', fontSize: '0.94rem', maxWidth: '68ch' }}>
          Official SEE model papers, Legezt practice sets, and faculty question banks in original PDF form, plus extracted past-paper provenance.
        </p>
      </div>

      {/* Subject Picker */}
      <div role="group" aria-label="Filter sources by subject" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {SUBJECTS_CATALOG.map((s) => (
          <button
            key={s.code}
            type="button"
            aria-pressed={selectedSubject === s.code}
            onClick={() => setSelectedSubject(s.code)}
            className={selectedSubject === s.code ? 'folio-btn-primary' : 'folio-btn-secondary'}
            style={{ padding: '8px 14px', fontSize: '0.84rem' }}
          >
            {s.code}
          </button>
        ))}
      </div>

      {/* PDF Document Shelf */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 14,
          marginBottom: 20,
        }}
      >
        {pdfDocs.map((doc) => {
          const categoryLabel = formatDocCategory(doc.id, doc.kind);
          return (
            <article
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
                aria-hidden="true"
                style={{
                  width: 82,
                  height: 114,
                  flexShrink: 0,
                  borderRadius: 7,
                  background: 'linear-gradient(155deg, #efe7d6 0%, #ded2ba 100%)',
                  color: '#1b1e1b',
                  border: '1px solid rgba(27,30,27,0.22)',
                  padding: '9px 7px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  textAlign: 'center',
                }}
              >
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.68rem', opacity: 0.72 }}>
                  {doc.subject}
                </span>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '0.78rem', fontWeight: 600, lineHeight: 1.15 }}>
                  {doc.title.replace(`${doc.subject} `, '').slice(0, 26)}
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', opacity: 0.85 }}>
                  {doc.pageCount}p PDF
                </span>
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.71rem',
                      fontWeight: 700,
                      padding: '2px 7px',
                      borderRadius: 6,
                      background: doc.id.includes('see-official') || doc.id.includes('see-set')
                        ? 'var(--badge-high-bg)'
                        : 'var(--accent-soft)',
                      color: doc.id.includes('see-official') || doc.id.includes('see-set')
                        ? 'var(--badge-high-ink)'
                        : 'var(--app-ink-secondary)',
                    }}
                  >
                    {categoryLabel}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--app-ink-muted)' }}>
                    {doc.pageCount} page{doc.pageCount === 1 ? '' : 's'}
                  </span>
                </div>

                <h2 style={{ fontSize: '0.98rem', fontWeight: 700, margin: '0 0 4px', color: 'var(--app-ink)' }}>
                  {doc.title}
                </h2>
                <div style={{ fontSize: '0.82rem', color: 'var(--app-ink-secondary)', marginBottom: 12, lineHeight: 1.4 }}>
                  {doc.subtitle}
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="folio-btn-primary"
                    onClick={() => onOpenPaper(doc.id)}
                    style={{ padding: '7px 12px', minHeight: 38, fontSize: '0.82rem' }}
                  >
                    <span>Open reader</span>
                    <ExternalLink size={14} />
                  </button>
                  <a
                    href={doc.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="folio-btn-secondary"
                    style={{ padding: '7px 10px', minHeight: 38, fontSize: '0.8rem', textDecoration: 'none' }}
                  >
                    <FileText size={13} />
                    <span>Open PDF</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Honest Past Paper Provenance & Blocked Scan Transparency */}
      <div className="folio-card" style={{ padding: 18, fontSize: '0.85rem', color: 'var(--app-ink-secondary)', lineHeight: 1.55 }}>
        <div style={{ fontWeight: 700, color: 'var(--app-ink)', marginBottom: 6 }}>
          {selectedSubject} archive provenance ({subjectInfo?.papersUsed ?? 0} extracted paper{subjectInfo?.papersUsed === 1 ? '' : 's'} · {subjectInfo?.questionsExtracted ?? 0} past questions)
        </div>
        {selectedSubject === 'BEFA' && (
          <div style={{ marginBottom: 6 }}>
            LR21 archive: {befaPapers.map((p) => `${p.id} (${p.year} ${p.category})`).join(' · ')}
          </div>
        )}
        {subjectInfo && subjectInfo.honestLimits.length > 0 && (
          <div style={{ marginBottom: 6 }}>
            {subjectInfo.honestLimits.join(' · ')}
          </div>
        )}
        {subjectInfo && subjectInfo.blockedPapers.length > 0 && (
          <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {subjectInfo.blockedPapers.map((bp, idx) => (
              <div key={`${bp.file}-${idx}`} style={{ display: 'flex', alignItems: 'flex-start', gap: 7, color: 'var(--app-ink-muted)' }}>
                <ShieldAlert size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  Excluded scanned image PDF: <strong>{bp.file}</strong> — {bp.reason}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
