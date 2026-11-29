import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  MoreVertical,
  Sparkles,
} from 'lucide-react';
import { renderAnswerForModes } from '../data/answerModes';
import { buildTopicAnalysis } from '../data/mlEngine';
import { resolveUnifiedAnswer } from '../data/subjectBankRegistry';
import { ALL_FORMULAS_MAP } from '../data/subjectFormulas';
import { getSubjectMemoryTrick } from '../data/subjectKeywordsAndTricks';
import type {
  AnswerDifficulty,
  AnswerLength,
  MlStudentState,
} from '../types/app';
import type { UnifiedQuestionItem } from '../types/subjectBank';
import { SubjectDiagramSvg } from './SubjectDiagramSvg';

interface Props {
  item: UnifiedQuestionItem;
  mlState: MlStudentState;
  onBack: () => void;
  onChangeModes: (difficulty: AnswerDifficulty, length: AnswerLength) => void;
  onToggleRevised: (topicId: string) => void;
  onToggleBookmark: (topicId: string) => void;
}

export const ExamAnswerView: React.FC<Props> = ({
  item,
  mlState,
  onBack,
  onChangeModes,
  onToggleRevised,
  onToggleBookmark,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const spec = resolveUnifiedAnswer(item);
  const rendered = renderAnswerForModes(
    spec,
    item,
    mlState.preferredDifficulty,
    mlState.preferredLength
  );
  const trick = getSubjectMemoryTrick(item.subject, item.topicName);
  const analysis = buildTopicAnalysis(item, mlState);

  const isRevised = mlState.revisedTopicIds.includes(item.topicId);
  const isBookmarked = mlState.bookmarkedTopicIds.includes(item.topicId);

  return (
    <section aria-labelledby="answer-title">
      {/* Top Action Strip: Back + Bookmark + Revised + Answer Depth Mode */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          marginBottom: 14,
          position: 'relative',
          flexWrap: 'wrap',
        }}
      >
        <button type="button" className="folio-btn-secondary" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => onToggleBookmark(item.topicId)}
            className={isBookmarked ? 'folio-btn-primary' : 'folio-btn-secondary'}
            style={{ padding: '8px 12px', fontSize: '0.82rem' }}
            aria-pressed={isBookmarked}
          >
            <Bookmark size={15} />
            <span>{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleRevised(item.topicId)}
            className={isRevised ? 'folio-btn-primary' : 'folio-btn-secondary'}
            style={{ padding: '8px 12px', fontSize: '0.82rem' }}
            aria-pressed={isRevised}
          >
            <CheckCircle2 size={15} />
            <span>{isRevised ? 'Revised' : 'Mark as revised'}</span>
          </button>

          {/* Answer format mode menu */}
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="folio-btn-secondary"
              aria-haspopup="true"
              aria-expanded={menuOpen}
              aria-label="Answer depth and length modes"
              style={{ padding: '8px 12px', fontSize: '0.82rem' }}
            >
              <MoreVertical size={16} />
              <span style={{ fontFamily: 'var(--font-mono)' }}>{rendered.badgeLabel}</span>
            </button>

            {menuOpen && (
              <div
                role="dialog"
                aria-label="Answer format options"
                className="folio-card"
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 'calc(100% + 8px)',
                  zIndex: 30,
                  width: 276,
                  padding: 14,
                  boxShadow: '0 18px 44px rgba(0,0,0,0.38)',
                }}
              >
                <div style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: 'var(--app-ink-muted)', marginBottom: 6 }}>
                  DEPTH MODE
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 12 }}>
                  {(['easy', 'medium', 'hard'] as AnswerDifficulty[]).map((diff) => (
                    <button
                      key={diff}
                      type="button"
                      aria-pressed={mlState.preferredDifficulty === diff}
                      onClick={() => onChangeModes(diff, mlState.preferredLength)}
                      className={
                        mlState.preferredDifficulty === diff
                          ? 'folio-btn-primary'
                          : 'folio-btn-secondary'
                      }
                      style={{ padding: '6px 4px', fontSize: '0.78rem', textTransform: 'capitalize' }}
                    >
                      {diff}
                    </button>
                  ))}
                </div>

                <div style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: 'var(--app-ink-muted)', marginBottom: 6 }}>
                  LENGTH MODE
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 10 }}>
                  {(['short', 'medium', 'long'] as AnswerLength[]).map((len) => (
                    <button
                      key={len}
                      type="button"
                      aria-pressed={mlState.preferredLength === len}
                      onClick={() => onChangeModes(mlState.preferredDifficulty, len)}
                      className={
                        mlState.preferredLength === len
                          ? 'folio-btn-primary'
                          : 'folio-btn-secondary'
                      }
                      style={{ padding: '6px 4px', fontSize: '0.78rem', textTransform: 'capitalize' }}
                    >
                      {len}
                    </button>
                  ))}
                </div>

                <div style={{ fontSize: '0.76rem', color: 'var(--app-ink-muted)', lineHeight: 1.4 }}>
                  Saved automatically on this device.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Warm Ivory Reading Paper Sheet */}
      <article className="exam-answer-sheet with-ruled-lines">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 10 }}>
          <span
            style={{
              padding: '3px 9px',
              borderRadius: 6,
              background: '#1e4b35',
              color: '#f7f4ec',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              fontWeight: 700,
            }}
          >
            {item.unit} · {item.marks} marks ({item.kind})
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#464f48' }}>
            {item.co} · {item.btl} · {item.verdictLabel}
          </span>
          {spec.verifiedLabel && (
            <span
              style={{
                padding: '3px 9px',
                borderRadius: 6,
                background: 'rgba(30, 75, 53, 0.13)',
                color: '#18422d',
                fontSize: '0.74rem',
                fontWeight: 700,
              }}
            >
              {spec.verifiedLabel}
            </span>
          )}
        </div>

        <h1
          id="answer-title"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.5rem, 2.8vw, 2.05rem)',
            fontWeight: 500,
            color: '#161a17',
            margin: '0 0 8px',
            lineHeight: 1.25,
          }}
        >
          {item.question}
        </h1>

        {item.citations.length > 0 && (
          <div style={{ fontSize: '0.84rem', color: '#464f48', marginBottom: 14 }}>
            <strong>Citations:</strong> {item.citations.join(', ')} ({item.evidence})
          </div>
        )}

        <hr style={{ border: 'none', borderTop: '1px solid rgba(26, 30, 27, 0.16)', margin: '14px 0 18px' }} />

        {rendered.conciseTopicNote && (
          <div
            style={{
              padding: '10px 14px',
              borderRadius: 10,
              background: 'rgba(180, 120, 25, 0.12)',
              border: '1px solid rgba(180, 120, 25, 0.28)',
              color: '#5c3c09',
              fontSize: '0.86rem',
              marginBottom: 16,
            }}
          >
            {rendered.conciseTopicNote}
          </div>
        )}

        {/* Lead Summary */}
        <p style={{ fontSize: '1.05rem', lineHeight: 1.65, color: '#1b201c', margin: '0 0 20px', fontWeight: 500, maxWidth: '70ch' }}>
          {rendered.leadSummary}
        </p>

        {/* Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {rendered.sections.map((sec) => (
            <div key={sec.heading}>
              <h2
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1.04rem',
                  fontWeight: 700,
                  color: '#173e2b',
                  background: 'rgba(30, 75, 53, 0.09)',
                  padding: '8px 12px',
                  borderRadius: 8,
                  margin: '0 0 10px',
                }}
              >
                {sec.heading}
              </h2>

              {sec.paragraph && (
                <p style={{ margin: '0 0 10px', lineHeight: 1.65, color: '#212622', fontSize: '0.98rem', maxWidth: '70ch' }}>
                  {sec.paragraph}
                </p>
              )}

              {sec.points && sec.points.length > 0 && (
                <ul style={{ margin: '0 0 10px', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8, maxWidth: '70ch' }}>
                  {sec.points.map((pt, i) => (
                    <li key={i} style={{ lineHeight: 1.58, color: '#212622', fontSize: '0.96rem' }}>
                      {pt}
                    </li>
                  ))}
                </ul>
              )}

              {sec.table && (
                <div style={{ overflowX: 'auto' }}>
                  <table className="exam-answer-table">
                    <thead>
                      <tr>
                        {sec.table.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Handwritten Notebook Formula Images */}
              {sec.formulaIds && sec.formulaIds.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, margin: '12px 0' }}>
                  {sec.formulaIds.map((fid) => {
                    const formula = ALL_FORMULAS_MAP.get(fid);
                    if (!formula) return null;
                    return (
                      <figure
                        key={fid}
                        style={{
                          margin: 0,
                          borderRadius: 12,
                          overflow: 'hidden',
                          border: '1px solid rgba(26,30,27,0.16)',
                          background: '#f9f5eb',
                        }}
                      >
                        <img
                          src={formula.src}
                          alt={formula.title}
                          style={{ width: '100%', height: 'auto', display: 'block' }}
                        />
                      </figure>
                    );
                  })}
                </div>
              )}

              {sec.diagramId && (
                <div style={{ margin: '12px 0', borderRadius: 12, overflow: 'hidden' }}>
                  <SubjectDiagramSvg diagramId={sec.diagramId} />
                </div>
              )}

              {sec.highlightBox && (
                <div
                  style={{
                    marginTop: 10,
                    padding: '10px 14px',
                    borderRadius: 10,
                    background: 'rgba(30, 75, 53, 0.1)',
                    borderLeft: '3px solid #1e4b35',
                    fontSize: '0.92rem',
                    color: '#192920',
                    maxWidth: '70ch',
                  }}
                >
                  {sec.highlightBox}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Examiner-Level Hard Mode Additions */}
        {rendered.examinerAdditions.length > 0 && (
          <div
            style={{
              marginTop: 20,
              padding: '14px 16px',
              borderRadius: 12,
              background: 'rgba(26, 30, 27, 0.06)',
              border: '1px solid rgba(26, 30, 27, 0.14)',
            }}
          >
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#173e2b', marginBottom: 6 }}>
              Detailed examiner notes (Hard mode)
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 5, fontSize: '0.9rem', color: '#283029' }}>
              {rendered.examinerAdditions.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Exam Tip */}
        <div
          style={{
            marginTop: 20,
            padding: '12px 15px',
            borderRadius: 12,
            background: 'rgba(30, 75, 53, 0.12)',
            border: '1px solid rgba(30, 75, 53, 0.25)',
            display: 'flex',
            gap: 10,
            alignItems: 'flex-start',
            color: '#153424',
            fontSize: '0.92rem',
          }}
        >
          <Lightbulb size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>Writing tip:</strong> {rendered.examTip}
          </div>
        </div>
      </article>

      {/* Memory Hook + Topic Context */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 14,
          marginTop: 18,
        }}
      >
        <div className="folio-card" style={{ padding: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Sparkles size={17} style={{ color: 'var(--accent)' }} />
            <h3 style={{ margin: 0, fontSize: '1.02rem', fontWeight: 700 }}>
              Memory hook · {trick.hookTitle}
            </h3>
          </div>
          <p style={{ margin: '0 0 12px', fontSize: '0.92rem', color: 'var(--app-ink-secondary)', lineHeight: 1.55 }}>
            {trick.trickText}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {trick.keywordHook.map((kw) => (
              <span
                key={kw}
                style={{
                  fontSize: '0.76rem',
                  fontFamily: 'var(--font-mono)',
                  padding: '3px 8px',
                  borderRadius: 999,
                  background: 'var(--accent-soft)',
                  color: 'var(--app-ink)',
                }}
              >
                {kw}
              </span>
            ))}
          </div>
        </div>

        <div className="folio-card" style={{ padding: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <BookOpen size={17} style={{ color: 'var(--accent)' }} />
            <h3 style={{ margin: 0, fontSize: '1.02rem', fontWeight: 700 }}>
              Topic context
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.86rem', color: 'var(--app-ink-secondary)', lineHeight: 1.5 }}>
            <div>
              <strong style={{ color: 'var(--app-ink)' }}>Archive basis:</strong> {analysis.whyItMatters}
            </div>
            <div>
              <strong style={{ color: 'var(--app-ink)' }}>Paper section:</strong> {analysis.paperWeightInsight}
            </div>
            <div>
              <strong style={{ color: 'var(--app-ink)' }}>Study status:</strong> {analysis.studyConfidenceNote}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
