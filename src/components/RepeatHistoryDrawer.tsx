import React from 'react';
import { ArrowRight, CheckCircle2, History } from 'lucide-react';
import { buildTopicAnalysis } from '../data/mlEngine';
import type { MlStudentState } from '../types/app';
import type { UnifiedQuestionItem } from '../types/subjectBank';

interface Props {
  item: UnifiedQuestionItem;
  mlState: MlStudentState;
  onViewAnswer: (item: UnifiedQuestionItem) => void;
}

export const RepeatHistoryDrawer: React.FC<Props> = ({
  item,
  mlState,
  onViewAnswer,
}) => {
  const analysis = buildTopicAnalysis(item, mlState);
  const maxBar = Math.max(2, ...item.yearBreakdown.map((y) => y.totalCount));

  return (
    <div className="q-history-drawer">
      <div className="q-history-inner">
        <div
          style={{
            marginTop: 14,
            paddingTop: 14,
            borderTop: '1px dashed var(--app-border)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 14,
            alignItems: 'center',
          }}
        >
          <div
            style={{
              padding: '12px 14px',
              borderRadius: 12,
              background: 'var(--app-surface-raised)',
              border: '1px solid var(--app-border)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
                fontSize: '0.76rem',
                fontFamily: 'var(--font-mono)',
                gap: 6,
                flexWrap: 'wrap',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 700, color: 'var(--app-ink)' }}>
                <History size={13} />
                {item.verdictLabel}
              </span>
              {item.predictionPct !== null && (
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: 999,
                    background: 'var(--badge-high-bg)',
                    color: 'var(--badge-high-ink)',
                    fontWeight: 700,
                  }}
                >
                  Index {item.predictionPct}/100
                </span>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, alignItems: 'end', height: 64 }}>
              {item.yearBreakdown.map((yb, i) => {
                const heightPct = yb.totalCount > 0 ? Math.max(26, Math.round((yb.totalCount / maxBar) * 100)) : 8;
                const splitLabel = [
                  yb.mainCount > 0 ? `${yb.mainCount}M` : '',
                  yb.backlogCount > 0 ? `${yb.backlogCount}B` : '',
                  yb.bothCount > 0 ? `${yb.bothCount}M+B` : '',
                ]
                  .filter(Boolean)
                  .join('·');

                return (
                  <div
                    key={yb.year}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      height: '100%',
                    }}
                  >
                    <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--app-ink-secondary)', marginBottom: 3 }}>
                      {splitLabel || '—'}
                    </div>
                    <div
                      className="graph-bar-fill"
                      style={{
                        width: '74%',
                        height: `${heightPct}%`,
                        borderRadius: '6px 6px 2px 2px',
                        animationDelay: `${i * 70}ms`,
                        background:
                          yb.totalCount === 0
                            ? 'var(--app-border-strong)'
                            : yb.backlogCount > 0 && yb.mainCount === 0
                              ? 'var(--badge-med-ink)'
                              : 'var(--accent)',
                      }}
                    />
                    <div style={{ fontSize: '0.74rem', fontFamily: 'var(--font-mono)', marginTop: 4, color: 'var(--app-ink)' }}>
                      {yb.year}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: 8, fontSize: '0.75rem', color: 'var(--app-ink-muted)', lineHeight: 1.4 }}>
              {item.citations.length > 0
                ? `Citations: ${item.citations.join(', ')}`
                : `Sources: ${item.sources.join(', ')}`}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--app-ink-secondary)', lineHeight: 1.5 }}>
              <strong style={{ color: 'var(--app-ink)' }}>Archive notes:</strong>{' '}
              {item.hasRepeatEvidence ? analysis.repeatPattern : item.verdictLabel}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <span style={{ fontSize: '0.76rem', color: 'var(--app-ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <CheckCircle2 size={13} />
                {item.sources.join(' · ')}
              </span>

              <button
                type="button"
                className="btn-answer-green"
                onClick={() => onViewAnswer(item)}
              >
                <span>View answer</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
