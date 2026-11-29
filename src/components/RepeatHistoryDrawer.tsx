import React from 'react';
import { ArrowRight, CheckCircle2, Flame } from 'lucide-react';
import type { BefaFullQuestionItem } from '../data/befaFullBank';
import { buildTopicAnalysis } from '../data/mlEngine';
import type { MlStudentState } from '../types/app';

interface Props {
  item: BefaFullQuestionItem;
  mlState: MlStudentState;
  onViewAnswer: (item: BefaFullQuestionItem) => void;
}

export const RepeatHistoryDrawer: React.FC<Props> = ({
  item,
  mlState,
  onViewAnswer,
}) => {
  const analysis = buildTopicAnalysis(
    { ...item, predictionPct: item.predictionPct ?? 0 },
    mlState
  );
  const maxBar = Math.max(2, ...item.yearBreakdown.map((y) => y.totalCount));

  return (
    <div className="q-history-drawer" aria-hidden={false}>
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
              background: 'rgba(0,0,0,0.2)',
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
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 700 }}>
                <Flame size={13} />
                {item.repeatCount} REPEAT HIT(S)
              </span>
              <span
                style={{
                  padding: '2px 8px',
                  borderRadius: 999,
                  background: item.predictionPct !== null ? 'var(--badge-high-bg)' : 'var(--badge-low-bg)',
                  color: item.predictionPct !== null ? 'var(--badge-high-ink)' : 'var(--badge-low-ink)',
                  fontWeight: 700,
                }}
              >
                {item.predictionPct !== null ? `${item.predictionPct}% RADAR` : 'NO REPEAT DATA'}
              </span>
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
                    <div style={{ fontSize: '0.67rem', fontFamily: 'var(--font-mono)', opacity: 0.85, marginBottom: 3 }}>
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
                            ? 'var(--app-border)'
                            : yb.backlogCount > 0 && yb.mainCount === 0
                              ? 'linear-gradient(180deg, #ffb84d 0%, #c9801d 100%)'
                              : 'linear-gradient(180deg, #00e08b 0%, #1c5b3e 100%)',
                      }}
                    />
                    <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', marginTop: 4 }}>
                      {yb.year}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: 8, fontSize: '0.72rem', color: 'var(--app-ink-muted)' }}>
              {item.citations.length > 0
                ? `Citations: ${item.citations.join(', ')}`
                : `Sources: ${item.sources.join(', ')} (no 2023–2025 LR21 repeat)`}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: '0.82rem', color: 'var(--app-ink-secondary)', lineHeight: 1.45 }}>
              <strong style={{ color: 'var(--app-ink)' }}>Pattern note:</strong>{' '}
              {item.hasRepeatEvidence ? analysis.repeatPattern : item.verdictLabel}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--app-ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <CheckCircle2 size={13} />
                {item.sources.join(' · ')}
              </span>

              <button
                type="button"
                className="btn-answer-green"
                onClick={(e) => {
                  e.stopPropagation();
                  onViewAnswer(item);
                }}
              >
                <span>View Answer</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
