import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Clock, Play } from 'lucide-react';
import { getQuestionsForSubject } from '../data/subjectBankRegistry';
import type { MlStudentState, SubjectCode } from '../types/app';
import type { UnifiedQuestionItem } from '../types/subjectBank';

interface Props {
  subjectCode: SubjectCode;
  mlState: MlStudentState;
  onStartQuestion: (item: UnifiedQuestionItem) => void;
}

type BudgetMinutes = 30 | 60 | 120;

export const StudyPlannerView: React.FC<Props> = ({
  subjectCode,
  mlState,
  onStartQuestion,
}) => {
  const [budget, setBudget] = useState<BudgetMinutes>(60);
  const subjectQuestions = useMemo(
    () => getQuestionsForSubject(subjectCode),
    [subjectCode]
  );

  const sessionQueue = useMemo(() => {
    const revisedSet = new Set(mlState.revisedTopicIds);
    const ranked = [...subjectQuestions].sort((a, b) => {
      const aRev = revisedSet.has(a.topicId) ? 1 : 0;
      const bRev = revisedSet.has(b.topicId) ? 1 : 0;
      if (aRev !== bRev) return aRev - bRev;
      return (b.predictionPct ?? -1) - (a.predictionPct ?? -1);
    });

    const items: Array<{ item: UnifiedQuestionItem; estMinutes: number; alreadyRevised: boolean }> = [];
    let used = 0;
    const seenTopics = new Set<string>();

    for (const q of ranked) {
      if (seenTopics.has(q.topicId)) continue;
      const est = q.kind === 'LAQ' ? 30 : 15;
      if (used + est <= budget || items.length === 0) {
        items.push({
          item: q,
          estMinutes: est,
          alreadyRevised: revisedSet.has(q.topicId),
        });
        seenTopics.add(q.topicId);
        used += est;
      }
      if (used >= budget) break;
    }
    const allRevisedInSubject = subjectQuestions.length > 0 && items.every((x) => x.alreadyRevised);
    return { items, totalEst: used, allRevisedInSubject };
  }, [subjectQuestions, budget, mlState.revisedTopicIds]);

  return (
    <section aria-labelledby="study-planner-heading">
      <div style={{ marginBottom: 18 }}>
        <h1
          id="study-planner-heading"
          className="serif-heading"
          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)', margin: 0 }}
        >
          Study plan
        </h1>
        <p style={{ margin: '6px 0 0', color: 'var(--app-ink-secondary)', fontSize: '0.94rem', maxWidth: '68ch' }}>
          Choose a time window to build a focused {subjectCode} queue prioritizing unrevised high-frequency topics (~30 min/LAQ, ~15 min/SAQ).
        </p>
      </div>

      {/* Time Budget Chips */}
      <div role="group" aria-label="Study time budget" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
        {(
          [
            { mins: 30, label: '30 min' },
            { mins: 60, label: '1 hour' },
            { mins: 120, label: '2 hours' },
          ] as Array<{ mins: BudgetMinutes; label: string }>
        ).map((opt) => (
          <button
            key={opt.mins}
            type="button"
            aria-pressed={budget === opt.mins}
            onClick={() => setBudget(opt.mins)}
            className={budget === opt.mins ? 'folio-btn-primary' : 'folio-btn-secondary'}
          >
            {budget === opt.mins && <Check size={15} />}
            <span>{opt.label}</span>
          </button>
        ))}
      </div>

      {/* Suggested Session Queue */}
      <div className="folio-card" style={{ padding: 20 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 8,
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              color: 'var(--app-ink-muted)',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            SUGGESTED SESSION (~{sessionQueue.totalEst} MIN)
          </span>
          <span style={{ fontSize: '0.84rem', color: 'var(--app-ink-secondary)' }}>
            {sessionQueue.allRevisedInSubject
              ? `All ${subjectCode} topics marked revised — showing review items`
              : `${sessionQueue.items.length} topic(s) queued`}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
          {sessionQueue.items.map(({ item, estMinutes, alreadyRevised }) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onStartQuestion(item)}
              className="folio-card-interactive"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                padding: '14px 16px',
                borderRadius: 12,
                border: '1px solid var(--app-border)',
                background: 'var(--app-surface-raised)',
                color: 'var(--app-ink)',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 9,
                    background: 'var(--accent-soft)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Clock size={16} />
                </span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{item.topicName}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--app-ink-secondary)', marginTop: 3 }}>
                    {item.unit} · {item.marks} marks · {item.verdictLabel} · ~{estMinutes} min
                    {alreadyRevised ? ' · Review again' : ''}
                  </div>
                </div>
              </div>
              <ArrowRight size={16} style={{ opacity: 0.72, flexShrink: 0 }} />
            </button>
          ))}
        </div>

        {sessionQueue.items[0] && (
          <button
            type="button"
            className="folio-btn-primary"
            onClick={() => onStartQuestion(sessionQueue.items[0].item)}
            style={{ width: '100%' }}
          >
            <Play size={16} />
            <span>Start session with {sessionQueue.items[0].item.unit}</span>
          </button>
        )}
      </div>
    </section>
  );
};
