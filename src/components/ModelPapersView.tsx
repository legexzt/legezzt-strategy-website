import React, { useMemo, useState } from 'react';
import { befaMeta, getTopicIdForCitation } from '../data/befaData';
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

    // Fallback: overlap of meaningful words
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
    <section aria-labelledby="model-papers-heading">
      <div
        className="folio-card"
        style={{
          padding: '20px 22px',
          marginBottom: 18,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 8,
        }}
      >
        <div style={{ color: 'var(--action-primary)' }}>
          <LaurelZCrest size={50} />
        </div>
        <h1
          id="model-papers-heading"
          className="serif-heading"
          style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', margin: 0 }}
        >
          {subjectCode} · Real Papers ({activePaper?.id ?? '—'})
        </h1>
        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--app-ink-secondary)' }}>
          Original past-paper question sequence preserved verbatim. Select any question to inspect repeats and open its answer.
        </p>

        {/* Paper Selector */}
        <div
          style={{
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginTop: 8,
          }}
        >
          {papers.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelectedPaperId(p.id);
                setActiveRawKey(null);
              }}
              className={activePaper?.id === p.id ? 'folio-btn-primary' : 'folio-btn-secondary'}
              style={{ padding: '7px 12px', fontSize: '0.8rem' }}
            >
              {p.id} · {p.year} ({p.category})
            </button>
          ))}
        </div>
      </div>

      {activePaper && (
        <div
          className="folio-card"
          style={{
            padding: '13px 16px',
            marginBottom: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
            fontSize: '0.83rem',
          }}
        >
          <div>
            <strong>{activePaper.exam}</strong> · Sem {activePaper.sem} · {activePaper.dept}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--app-ink-secondary)' }}>
            {activePaper.date} · {activePaper.course_code} · {activePaper.max_marks} Marks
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
            <div
              key={rawKey}
              className={`q-row-card ${isOpen ? 'is-active' : ''}`}
              tabIndex={0}
              onClick={() => setActiveRawKey(isOpen ? null : rawKey)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveRawKey(isOpen ? null : rawKey);
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flex: 1 }}>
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
                  <div>
                    <div className="q-row-title" style={{ fontSize: '0.96rem', fontWeight: 600, lineHeight: 1.45 }}>
                      {rq.text}
                    </div>
                    <div style={{ marginTop: 6, fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: 'var(--app-ink-muted)' }}>
                      {rq.co} · {rq.btl} {linked ? `· Mapped to ${linked.unit} (${linked.tier})` : ''}
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '4px 9px',
                    borderRadius: 8,
                    border: '1px solid var(--app-border)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  [{rq.marks}]
                </span>
              </div>

              {isOpen && linked && (
                <RepeatHistoryDrawer
                  item={linked}
                  mlState={mlState}
                  onViewAnswer={onViewAnswer}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Provenance Note on Faculty Banks & Scanned Papers */}
      <div className="folio-card" style={{ padding: '14px 18px', fontSize: '0.82rem', color: 'var(--app-ink-secondary)' }}>
        <div>
          <strong>Match-check sources:</strong> {subject.impSources.join(' · ')}
        </div>
        {subjectCode === 'BEFA' && befaMeta.blocked.length > 0 && (
          <div style={{ marginTop: 6, color: 'var(--app-ink-muted)' }}>
            <strong>Excluded scanned file:</strong> {befaMeta.blocked[0].file} — {befaMeta.blocked[0].reason}
          </div>
        )}
      </div>
    </section>
  );
};
