import React, { useMemo, useState } from 'react';
import { Check, Search } from 'lucide-react';
import { UNITS, befaLaqs, befaSaqs } from '../data/befaData';
import type { BefaQuestionItem, QuestionKind, Tier, UnitName } from '../types/befa';
import type { MlStudentState } from '../types/app';
import { LaurelZCrest } from './MarksCrest';
import { RepeatHistoryDrawer } from './RepeatHistoryDrawer';

interface Props {
  selectedUnit: UnitName;
  selectedKind: QuestionKind;
  activeQuestionId: string | null;
  mlState: MlStudentState;
  onChangeUnit: (unit: UnitName) => void;
  onChangeKind: (kind: QuestionKind) => void;
  onInspectQuestion: (item: BefaQuestionItem) => void;
  onViewAnswer: (item: BefaQuestionItem) => void;
}

export const QuestionBankView: React.FC<Props> = ({
  selectedUnit,
  selectedKind,
  activeQuestionId,
  mlState,
  onChangeUnit,
  onChangeKind,
  onInspectQuestion,
  onViewAnswer,
}) => {
  const [tierFilter, setTierFilter] = useState<'ALL' | Tier | 'NEW'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const revisedSet = useMemo(() => new Set(mlState.revisedTopicIds), [mlState.revisedTopicIds]);

  const filteredQuestions = useMemo(() => {
    const source = selectedKind === 'SAQ' ? befaSaqs : befaLaqs;
    const qLower = searchQuery.trim().toLowerCase();
    return source.filter((item) => {
      if (item.unit !== selectedUnit) return false;
      if (tierFilter === 'NEW' && !item.isNew) return false;
      if (tierFilter !== 'ALL' && tierFilter !== 'NEW' && item.tier !== tierFilter) return false;
      if (
        qLower &&
        !item.question.toLowerCase().includes(qLower) &&
        !item.topicName.toLowerCase().includes(qLower)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedUnit, selectedKind, tierFilter, searchQuery]);

  const saqCount = useMemo(
    () => befaSaqs.filter((q) => q.unit === selectedUnit).length,
    [selectedUnit]
  );
  const laqCount = useMemo(
    () => befaLaqs.filter((q) => q.unit === selectedUnit).length,
    [selectedUnit]
  );

  return (
    <section aria-labelledby="qbank-heading">
      {/* Laurel-Z Crest Academic Header (Visual Brief §9 & PDF p6) */}
      <div
        className="folio-card"
        style={{
          padding: '20px 22px',
          marginBottom: 18,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 6,
        }}
      >
        <div style={{ color: 'var(--action-primary)' }}>
          <LaurelZCrest size={52} />
        </div>
        <h1
          id="qbank-heading"
          className="serif-heading"
          style={{ fontSize: 'clamp(1.65rem, 3vw, 2.2rem)', margin: 0 }}
        >
          BEFA · {selectedUnit}
        </h1>
        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--app-ink-secondary)' }}>
          Questions only at first — hover, focus, or tap a question to reveal its repeat history &amp; View Answer.
        </p>

        {/* Unit Selector Pills (swipeable on mobile) */}
        <div
          style={{
            display: 'flex',
            gap: 8,
            overflowX: 'auto',
            maxWidth: '100%',
            padding: '10px 2px 2px',
          }}
        >
          {UNITS.map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => onChangeUnit(u)}
              className={selectedUnit === u ? 'folio-btn-primary' : 'folio-btn-secondary'}
              style={{ padding: '7px 14px', fontSize: '0.84rem', whiteSpace: 'nowrap' }}
            >
              {u}
            </button>
          ))}
        </div>

        {/* Separate SAQ / LAQ Toggle */}
        <div
          style={{
            marginTop: 8,
            display: 'inline-grid',
            gridTemplateColumns: '1fr 1fr',
            borderRadius: 12,
            border: '1px solid var(--app-border)',
            background: 'var(--app-bg)',
            padding: 4,
            width: 'min(340px, 100%)',
          }}
        >
          <button
            type="button"
            onClick={() => onChangeKind('SAQ')}
            style={{
              padding: '9px 12px',
              borderRadius: 9,
              border: 'none',
              fontWeight: 700,
              fontSize: '0.86rem',
              background: selectedKind === 'SAQ' ? 'var(--action-primary)' : 'transparent',
              color: selectedKind === 'SAQ' ? 'var(--action-primary-ink)' : 'var(--app-ink-secondary)',
            }}
          >
            SAQ (2M) · {saqCount}
          </button>
          <button
            type="button"
            onClick={() => onChangeKind('LAQ')}
            style={{
              padding: '9px 12px',
              borderRadius: 9,
              border: 'none',
              fontWeight: 700,
              fontSize: '0.86rem',
              background: selectedKind === 'LAQ' ? 'var(--action-primary)' : 'transparent',
              color: selectedKind === 'LAQ' ? 'var(--action-primary-ink)' : 'var(--app-ink-secondary)',
            }}
          >
            LAQ (6M / 12M) · {laqCount}
          </button>
        </div>
      </div>

      {/* Filters + Search */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          flexWrap: 'wrap',
          marginBottom: 14,
        }}
      >
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {(['ALL', 'HIGH', 'MEDIUM', 'LOW', 'NEW'] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setTierFilter(tier)}
              style={{
                padding: '6px 11px',
                borderRadius: 999,
                border: '1px solid var(--app-border)',
                background: tierFilter === tier ? 'var(--action-primary)' : 'var(--app-surface)',
                color: tierFilter === tier ? 'var(--action-primary-ink)' : 'var(--app-ink-secondary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.73rem',
                fontWeight: 700,
              }}
            >
              {tier}
            </button>
          ))}
        </div>

        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '7px 12px',
            borderRadius: 10,
            border: '1px solid var(--app-border)',
            background: 'var(--app-surface)',
            minWidth: 210,
            flex: '1 1 220px',
            maxWidth: 320,
          }}
        >
          <Search size={15} style={{ color: 'var(--app-ink-muted)' }} />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Filter ${selectedUnit} ${selectedKind}s...`}
            style={{
              border: 'none',
              background: 'transparent',
              color: 'var(--app-ink)',
              fontSize: '0.86rem',
              width: '100%',
              outline: 'none',
            }}
          />
        </label>
      </div>

      {/* Question List (NO answers shown until green View Answer clicked) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
        {filteredQuestions.length === 0 ? (
          <div className="folio-card" style={{ padding: 24, textAlign: 'center', color: 'var(--app-ink-secondary)' }}>
            No {selectedKind} questions matched that filter in {selectedUnit}.
          </div>
        ) : (
          filteredQuestions.map((item, index) => {
            const isActive = activeQuestionId === item.id || hoveredId === item.id;
            const isRevised = revisedSet.has(item.topicId);
            return (
              <div
                key={item.id}
                className={`q-row-card ${isActive ? 'is-active' : ''}`}
                tabIndex={0}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId((cur) => (cur === item.id ? null : cur))}
                onFocus={() => onInspectQuestion(item)}
                onClick={() => onInspectQuestion(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onInspectQuestion(item);
                  }
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flex: 1 }}>
                    <span
                      style={{
                        flexShrink: 0,
                        minWidth: 28,
                        height: 28,
                        borderRadius: 8,
                        background: 'var(--accent-soft)',
                        color: 'var(--app-ink)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                      }}
                    >
                      {index + 1}
                    </span>
                    <div>
                      <div className="q-row-title" style={{ fontSize: '0.98rem', fontWeight: 600, lineHeight: 1.45 }}>
                        {item.question}
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          flexWrap: 'wrap',
                          marginTop: 7,
                          fontSize: '0.73rem',
                          fontFamily: 'var(--font-mono)',
                        }}
                      >
                        <span
                          style={{
                            padding: '2px 7px',
                            borderRadius: 6,
                            background:
                              item.tier === 'HIGH'
                                ? 'var(--badge-high-bg)'
                                : item.tier === 'MEDIUM'
                                  ? 'var(--badge-med-bg)'
                                  : 'var(--badge-low-bg)',
                            color:
                              item.tier === 'HIGH'
                                ? 'var(--badge-high-ink)'
                                : item.tier === 'MEDIUM'
                                  ? 'var(--badge-med-ink)'
                                  : 'var(--badge-low-ink)',
                            fontWeight: 700,
                          }}
                        >
                          {item.tier}
                        </span>
                        <span style={{ color: 'var(--app-ink-muted)' }}>
                          {item.co} · {item.btl}
                        </span>
                        {item.isNew && (
                          <span style={{ color: '#ffb84d', fontWeight: 700 }}>NEW IN 2025/BANK</span>
                        )}
                        {isRevised && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: 'var(--badge-high-ink)', fontWeight: 700 }}>
                            <Check size={12} /> Revised
                          </span>
                        )}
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
                      border: '1px solid var(--app-border)',
                      color: 'var(--app-ink-secondary)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    [{item.marks} Marks]
                  </span>
                </div>

                {isActive && (
                  <RepeatHistoryDrawer
                    item={item}
                    mlState={mlState}
                    onViewAnswer={onViewAnswer}
                  />
                )}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};
