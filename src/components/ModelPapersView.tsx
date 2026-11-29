import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { getTopicIdForCitation } from '../data/befaData';
import {
  getPapersAndRawQuestions,
  getQuestionsForSubject,
} from '../data/subjectBankRegistry';
import { SUBJECT_BY_CODE } from '../data/subjectsCatalog';
import type { MlStudentState, SubjectCode } from '../types/app';
import type { UnifiedQuestionItem } from '../types/subjectBank';
import { LaurelZCrest } from './MarksCrest';
import { RepeatHistoryDrawer } from './RepeatHistoryDrawer';

interface Props {
  subjectCode: SubjectCode;
  mlState: MlStudentState;
  onViewAnswer: (item: UnifiedQuestionItem) => void;
}

export const ModelPapersView: React.FC<Props> = ({
  subjectCode,
  mlState,
  onViewAnswer,
}) => {
  const subject = SUBJECT_BY_CODE.get(subjectCode)!;
  const { papers, rawQuestions } = useMemo(
    () => getPapersAndRawQuestions(subjectCode),
    [subjectCode]
  );
  const subjectQuestions = useMemo(
    () => getQuestionsForSubject(subjectCode),
    [subjectCode]
  );

  const [selectedPaperId, setSelectedPaperId] = useState<string>(papers[0]?.id ?? '');
  const [activeRawKey, setActiveRawKey] = useState<string | null>(null);

  const activePaper = useMemo(
    () => papers.find((p) => p.id === selectedPaperId) ?? papers[0],
    [papers, selectedPaperId]
  );

  const paperQuestions = useMemo(
    () => (activePaper ? rawQuestions.filter((q) => q.paper === activePaper.id) : []),
    [rawQuestions, activePaper]
  );

  const resolveLinkedQuestion = (
    paperId: string,
    qno: string,
    rawText: string,
    marks: number
  ): UnifiedQuestionItem | null => {
    const preferredKind = marks <= 3 ? 'SAQ' : 'LAQ';

    if (subjectCode === 'BEFA') {
      const citKey = `${paperId}-Q${qno}`;
      const topicId = getTopicIdForCitation(citKey);
      if (topicId) {
        const hit =
          subjectQuestions.find((q) => q.topicId === topicId && q.kind === preferredKind) ??
          subjectQuestions.find((q) => q.topicId === topicId);
        if (hit) return hit;
      }
    }

    const normPaperQ = `${paperId} ${qno}`.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const byCitation = subjectQuestions.find(
      (q) =>
        q.kind === preferredKind &&
        q.citations.some((c) => c.toLowerCase().replace(/[^a-z0-9]+/g, ' ').includes(normPaperQ))
    );
    if (byCitation) return byCitation;

    const cleanRaw = rawText.toLowerCase().replace(/[^a-z0-9\s]+/g, ' ').trim();
    const prefix = cleanRaw.slice(0, 36);
    if (prefix.length >= 10) {
      const byPrefix =
        subjectQuestions.find((q) => q.kind === preferredKind && q.question.toLowerCase().replace(/[^a-z0-9\s]+/g, ' ').includes(prefix)) ??
        subjectQuestions.find((q) => q.question.toLowerCase().replace(/[^a-z0-9\s]+/g, ' ').includes(prefix));
      if (byPrefix) return byPrefix;
    }

    const tokens = cleanRaw.split(/\s+/).filter((w) => w.length > 3).slice(0, 6);
    if (tokens.length > 0) {
      let best: UnifiedQuestionItem | null = null;
      let bestScore = 0;
      for (const q of subjectQuestions) {
        if (q.kind !== preferredKind) continue;
        const ql = q.question.toLowerCase();
        const score = tokens.reduce((acc, t) => acc + (ql.includes(t) ? 1 : 0), 0);
        if (score > bestScore && score >= Math.min(2, tokens.length)) {
          bestScore = score;
          best = q;
        }
      }
      if (best) return best;
    }
    return null;
  };

  return (
    <section aria-labelledby="past-papers-heading">
      <div
        className="folio-card"
        style={{
          padding: '22px 24px',
          marginBottom: 18,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 8,
        }}
      >
        <div style={{ color: 'var(--action-primary)' }}>
          <LaurelZCrest size={48} />
        </div>
        <h1
          id="past-papers-heading"
          className="serif-heading"
          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)', margin: 0 }}
        >
          Past papers
        </h1>
        <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--app-ink-secondary)', maxWidth: '66ch' }}>
          {subjectCode} archived question sequence preserved verbatim ({papers.length} extracted paper{papers.length === 1 ? '' : 's'}). Select any question to view matches and open its answer.
        </p>

        {/* Paper Selector */}
        <div
          role="group"
          aria-label="Select archived past paper"
          style={{
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginTop: 8,
          }}
        >
          {papers.map((p) => {
            const active = activePaper?.id === p.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedPaperId(p.id);
                  setActiveRawKey(null);
                }}
                className={active ? 'folio-btn-primary' : 'folio-btn-secondary'}
                style={{ padding: '8px 13px', minHeight: 40, fontSize: '0.82rem' }}
              >
                {p.id} · {p.year} ({p.category})
              </button>
            );
          })}
        </div>
      </div>

      {activePaper && (
        <div
          className="folio-card"
          style={{
            padding: '14px 18px',
            marginBottom: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
            fontSize: '0.86rem',
          }}
        >
          <div>
            <strong>{activePaper.exam}</strong> · Sem {activePaper.sem} · {activePaper.dept}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--app-ink-secondary)', fontVariantNumeric: 'tabular-nums' }}>
            {activePaper.date} · {activePaper.course_code} ·{' '}
            {activePaper.max_marks != null
              ? `${activePaper.max_marks} marks`
              : 'Total marks not recorded in source'}
          </div>
        </div>
      )}

      {/* Original Question Sequence */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
        {paperQuestions.map((rq) => {
          const rawKey = `${rq.paper}-Q${rq.qno}`;
          const linked = resolveLinkedQuestion(rq.paper, rq.qno, rq.text, rq.marks);
          const isOpen = activeRawKey === rawKey;

          return (
            <article
              key={rawKey}
              className={`q-row-card ${isOpen ? 'is-active' : ''}`}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flex: 1, minWidth: 0 }}>
                  <span
                    style={{
                      flexShrink: 0,
                      padding: '4px 8px',
                      borderRadius: 8,
                      background: 'var(--accent-soft)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                    }}
                  >
                    {rq.qno}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <h2
                      className="q-row-title"
                      style={{ margin: 0, fontSize: '1rem', fontWeight: 600, lineHeight: 1.48 }}
                    >
                      {rq.text}
                    </h2>
                    <div style={{ marginTop: 6, fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--app-ink-muted)' }}>
                      {rq.co} · {rq.btl} {linked ? `· ${linked.unit} (${linked.tier})` : ''}
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    flexShrink: 0,
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    padding: '4px 9px',
                    borderRadius: 8,
                    border: '1px solid var(--app-border-strong)',
                    whiteSpace: 'nowrap',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {rq.marks} marks
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 8,
                  marginTop: 12,
                  paddingTop: 10,
                  borderTop: '1px solid var(--app-border)',
                }}
              >
                {linked ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setActiveRawKey(isOpen ? null : rawKey)}
                      className="folio-btn-secondary"
                      style={{ padding: '7px 12px', minHeight: 38, fontSize: '0.82rem' }}
                    >
                      {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                      <span>{isOpen ? 'Hide history' : 'Paper history'}</span>
                    </button>
                    <button
                      type="button"
                      className="btn-answer-green"
                      style={{ minHeight: 40 }}
                      onClick={() => onViewAnswer(linked)}
                    >
                      <span>View answer</span>
                    </button>
                  </>
                ) : (
                  <span style={{ fontSize: '0.8rem', color: 'var(--app-ink-muted)' }}>
                    Verbatim extracted question · no linked solution cluster yet
                  </span>
                )}
              </div>

              {isOpen && linked && (
                <RepeatHistoryDrawer
                  item={linked}
                  mlState={mlState}
                  onViewAnswer={onViewAnswer}
                />
              )}
            </article>
          );
        })}
      </div>

      {/* Provenance Note */}
      <div className="folio-card" style={{ padding: '15px 18px', fontSize: '0.84rem', color: 'var(--app-ink-secondary)', lineHeight: 1.55 }}>
        <div>
          <strong style={{ color: 'var(--app-ink)' }}>Matched banks:</strong> {subject.impSources.join(' · ')}
        </div>
        {subject.blockedPapers.map((bp, idx) => (
          <div key={`${bp.file}-${idx}`} style={{ marginTop: 6, color: 'var(--app-ink-muted)' }}>
            <strong>Excluded scan:</strong> {bp.file} — {bp.reason}
          </div>
        ))}
      </div>
    </section>
  );
};
