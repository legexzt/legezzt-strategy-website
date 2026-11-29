import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Clock, Play } from 'lucide-react';
import {
  allBefaFullQuestions,
  type BefaFullQuestionItem,
} from '../data/befaFullBank';
import type { MlStudentState } from '../types/app';

interface Props {
  mlState: MlStudentState;
  onStartQuestion: (item: BefaFullQuestionItem) => void;
}

type BudgetMinutes = 30 | 60 | 120;

export const StudyPlannerView: React.FC<Props> = ({ mlState, onStartQuestion }) => {
  const [budget, setBudget] = useState<BudgetMinutes>(60);

  // Transparent pace estimates per Visual Brief §9 (1 LAQ ≈ 30–35m, 1 SAQ ≈ 10–15m)
  const sessionQueue = useMemo(() => {
    const revisedSet = new Set(mlState.revisedTopicIds);
    const ranked = [...allBefaFullQuestions].sort((a, b) => {
      const aRev = revisedSet.has(a.topicId) ? 1 : 0;
      const bRev = revisedSet.has(b.topicId) ? 1 : 0;
      if (aRev !== bRev) return aRev - bRev;
      return (b.predictionPct ?? -1) - (a.predictionPct ?? -1);
    });

    const items: Array<{ item: BefaFullQuestionItem; estMinutes: number }> = [];
    let used = 0;
    const seenTopics = new Set<string>();

    for (const q of ranked) {
      if (seenTopics.has(q.topicId)) continue;
      const est = q.kind === 'LAQ' ? 30 : 15;
      if (used + est <= budget || items.length === 0) {
        items.push({ item: q, estMinutes: est });
        seenTopics.add(q.topicId);
        used += est;
      }
      if (used >= budget) break;
    }
    return { items, totalEst: used };
  }, [budget, mlState.revisedTopicIds]);

  return (
    <section aria-labelledby="study-planner-heading">
      <div style={{ marginBottom: 18 }}>
        <h1
          id="study-planner-heading"
          className="serif-heading"
          style={{ fontSize: 'clamp(1.65rem, 3vw, 2.3rem)', margin: 0 }}
        >
          How much time do you have?
        </h1>
        <p style={{ margin: '6px 0 0', color: 'var(--app-ink-secondary)', fontSize: '0.92rem' }}>
          Pick a study window — builds a prioritized BEFA queue from unrevised high-radar topics (estimated pace: ~30 min/LAQ, ~15 min/SAQ).
        </p>
      </div>

      {/* Time Budget Chips (PDF p12) */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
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
              letterSpacing: '0.08em',
              color: 'var(--app-ink-muted)',
            }}
          >
            ESTIMATED SESSION (~{sessionQueue.totalEst} MIN)
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--app-ink-secondary)' }}>
            {sessionQueue.items.length} topic(s) queued
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
          {sessionQueue.items.map(({ item, estMinutes }) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onStartQuestion(item)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                padding: '13px 15px',
                borderRadius: 12,
                border: '1px solid var(--app-border)',
                background: 'var(--app-bg-elevated)',
                color: 'var(--app-ink)',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span
                  style={{
                    width: 34,
                    height: 34,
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
                  <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{item.topicName}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--app-ink-secondary)', marginTop: 2 }}>
                    {item.unit} · {item.marks}M · {item.predictionPct}% radar · ~{estMinutes} min est.
                  </div>
                </div>
              </div>
              <ArrowRight size={16} style={{ opacity: 0.65, flexShrink: 0 }} />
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
