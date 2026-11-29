import React, { useMemo, useState } from 'react';
import {
  befaMeta,
  befaPapers,
  befaRawQuestions,
  getTopicIdForCitation,
} from '../data/befaData';
import {
  allBefaFullQuestions,
  type BefaFullQuestionItem,
} from '../data/befaFullBank';
import type { MlStudentState } from '../types/app';
import { LaurelZCrest } from './MarksCrest';
import { RepeatHistoryDrawer } from './RepeatHistoryDrawer';

interface Props {
  mlState: MlStudentState;
  onViewAnswer: (item: BefaFullQuestionItem) => void;
}

export const ModelPapersView: React.FC<Props> = ({ mlState, onViewAnswer }) => {
  const [selectedPaperId, setSelectedPaperId] = useState<string>(befaPapers[0]?.id ?? 'P1');
  const [activeRawKey, setActiveRawKey] = useState<string | null>(null);

  const activePaper = useMemo(
    () => befaPapers.find((p) => p.id === selectedPaperId) ?? befaPapers[0],
    [selectedPaperId]
  );

  // Preserve exact original question order from BEFA_analysis.json
  const paperQuestions = useMemo(
    () => befaRawQuestions.filter((q) => q.paper === selectedPaperId),
    [selectedPaperId]
  );

  const resolveLinkedQuestion = (citation: string, marks: number): BefaFullQuestionItem | null => {
    const topicId = getTopicIdForCitation(citation);
    if (!topicId) return null;
    const preferredKind = marks === 2 ? 'SAQ' : 'LAQ';
    return (
      allBefaFullQuestions.find((q) => q.topicId === topicId && q.kind === preferredKind) ??
      allBefaFullQuestions.find((q) => q.topicId === topicId) ??
      null
    );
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
          BEFA · Real Papers ({activePaper?.id})
        </h1>
        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--app-ink-secondary)' }}>
          Original LR21 question sequence preserved verbatim. Select any question to inspect cross-year Main &amp; Backlog repeats.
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
          {befaPapers.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelectedPaperId(p.id);
                setActiveRawKey(null);
              }}
              className={selectedPaperId === p.id ? 'folio-btn-primary' : 'folio-btn-secondary'}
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
          const linked = resolveLinkedQuestion(rawKey, rq.marks);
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

      {/* Provenance Note on Model Papers 1-7 & Blocked Scanned Paper */}
      <div className="folio-card" style={{ padding: '14px 18px', fontSize: '0.82rem', color: 'var(--app-ink-secondary)' }}>
        <div>
          <strong>Match-check sources:</strong> {befaMeta.impSources.join(' · ')}
        </div>
        {befaMeta.blocked.length > 0 && (
          <div style={{ marginTop: 6, color: 'var(--app-ink-muted)' }}>
            <strong>Excluded scanned file:</strong> {befaMeta.blocked[0].file} — {befaMeta.blocked[0].reason}
          </div>
        )}
      </div>
    </section>
  );
};
