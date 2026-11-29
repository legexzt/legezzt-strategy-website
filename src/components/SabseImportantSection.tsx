import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Calendar, Flame, History } from 'lucide-react';
import { UNITS } from '../data/befaData';
import { getSabseImportantDeck, type SabseImportantItem } from '../data/sabseImportant';
import type { SubjectCode } from '../types/app';
import type { UnitName } from '../types/befa';
import type { UnifiedQuestionItem } from '../types/subjectBank';

type ViewScope = 'top5' | 'unit' | 'all-high';

interface Props {
  subjectCode: SubjectCode;
  placement: 'dashboard' | 'question-bank';
  selectedUnit?: UnitName;
  onViewAnswer: (item: UnifiedQuestionItem) => void;
  onOpenUnit?: (unit: UnitName) => void;
}

export const SabseImportantSection: React.FC<Props> = ({
  subjectCode,
  placement,
  selectedUnit,
  onViewAnswer,
  onOpenUnit,
}) => {
  const deck = useMemo(() => getSabseImportantDeck(subjectCode), [subjectCode]);
  const [scope, setScope] = useState<ViewScope>('top5');
  const [unitFilter, setUnitFilter] = useState<'ALL' | UnitName>('ALL');

  useEffect(() => {
    setScope('top5');
    setUnitFilter('ALL');
  }, [subjectCode]);

  const unitItems = useMemo(
    () => (selectedUnit ? deck.allHighAndTop5.filter((i) => i.unit === selectedUnit) : []),
    [deck.allHighAndTop5, selectedUnit]
  );

  const visibleItems = useMemo<SabseImportantItem[]>(() => {
    if (scope === 'top5') return deck.top5;
    if (scope === 'unit' && selectedUnit) return unitItems;
    if (unitFilter === 'ALL') return deck.allHighAndTop5;
    return deck.allHighAndTop5.filter((i) => i.unit === unitFilter);
  }, [scope, deck.top5, deck.allHighAndTop5, selectedUnit, unitItems, unitFilter]);

  const headingId = `sabse-important-heading-${placement}`;
  const hasMoreBeyondTop5 = deck.allHighAndTop5.length > deck.top5.length;

  const scopeSummary = deck.isRelatedPapersSplit
    ? `Top 5 recurring topics across ${deck.archivedPaperTotal} archived CN papers (${deck.yearSpanLabel}), related DCN supporting papers, and faculty banks.`
    : `Top 5 picks + ${deck.allHighAndTop5.length} HIGH-tier topics across ${deck.archivedPaperTotal} text-extracted archived papers (${deck.yearSpanLabel})${
        deck.blockedPaperCount > 0
          ? ` (${deck.blockedPaperCount} scanned PDF${deck.blockedPaperCount === 1 ? '' : 's'} excluded)`
          : ''
      } and faculty banks.`;

  return (
    <section
      aria-labelledby={headingId}
      className="folio-card sabse-important-section"
      style={{
        padding: '20px 22px',
        marginBottom: 22,
        borderColor: 'var(--app-border-strong)',
        borderLeft: '4px solid var(--accent)',
      }}
    >
      {/* Header Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 14,
          marginBottom: 14,
        }}
      >
        <div style={{ minWidth: 0, flex: '1 1 320px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '3px 10px',
              borderRadius: 999,
              background: 'var(--badge-high-bg)',
              color: 'var(--badge-high-ink)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.73rem',
              fontWeight: 700,
              letterSpacing: '0.04em',
              marginBottom: 8,
            }}
          >
            <Flame size={13} aria-hidden="true" />
            <span>
              {subjectCode} DEC 2026 PRIORITY · {deck.top5.length} TOP PICKS
              {hasMoreBeyondTop5 ? ` · ${deck.allHighAndTop5.length} HIGH TIER` : ''}
            </span>
          </div>

          <h2
            id={headingId}
            className="serif-heading"
            style={{ fontSize: 'clamp(1.38rem, 2.4vw, 1.72rem)', margin: 0 }}
          >
            Sabse Important — Exam Mein Aane Wale
          </h2>

          <p
            style={{
              margin: '6px 0 0',
              fontSize: '0.88rem',
              color: 'var(--app-ink-secondary)',
              lineHeight: 1.5,
              maxWidth: '72ch',
            }}
          >
            {scopeSummary} Descriptive historical pattern only — never a guarantee of exact exam appearance.
          </p>
        </div>

        {/* Scope Switcher */}
        {(hasMoreBeyondTop5 || (placement === 'question-bank' && selectedUnit)) && (
          <div
            role="group"
            aria-label="Sabse Important question scope"
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              gap: 6,
              padding: 4,
              borderRadius: 12,
              border: '1px solid var(--app-border-strong)',
              background: 'var(--app-bg)',
            }}
          >
            <button
              type="button"
              aria-pressed={scope === 'top5'}
              onClick={() => setScope('top5')}
              style={{
                border: 'none',
                borderRadius: 8,
                padding: '8px 12px',
                minHeight: 40,
                fontSize: '0.82rem',
                fontWeight: 600,
                background: scope === 'top5' ? 'var(--action-primary)' : 'transparent',
                color: scope === 'top5' ? 'var(--action-primary-ink)' : 'var(--app-ink-secondary)',
              }}
            >
              Top 5 ({deck.top5.length})
            </button>

            {placement === 'question-bank' && selectedUnit && (
              <button
                type="button"
                aria-pressed={scope === 'unit'}
                onClick={() => setScope('unit')}
                style={{
                  border: 'none',
                  borderRadius: 8,
                  padding: '8px 12px',
                  minHeight: 40,
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  background: scope === 'unit' ? 'var(--action-primary)' : 'transparent',
                  color: scope === 'unit' ? 'var(--action-primary-ink)' : 'var(--app-ink-secondary)',
                }}
              >
                {selectedUnit} ({unitItems.length})
              </button>
            )}

            {hasMoreBeyondTop5 && (
              <button
                type="button"
                aria-pressed={scope === 'all-high'}
                onClick={() => setScope('all-high')}
                style={{
                  border: 'none',
                  borderRadius: 8,
                  padding: '8px 12px',
                  minHeight: 40,
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  background: scope === 'all-high' ? 'var(--action-primary)' : 'transparent',
                  color: scope === 'all-high' ? 'var(--action-primary-ink)' : 'var(--app-ink-secondary)',
                }}
              >
                All HIGH ({deck.allHighAndTop5.length})
              </button>
            )}
          </div>
        )}
      </div>

      {/* Optional Unit Sub-filter when viewing All HIGH */}
      {scope === 'all-high' && (
        <div
          role="group"
          aria-label="Filter Sabse Important by unit"
          style={{
            display: 'flex',
            gap: 6,
            flexWrap: 'wrap',
            marginBottom: 14,
            paddingBottom: 12,
            borderBottom: '1px solid var(--app-border)',
          }}
        >
          <button
            type="button"
            aria-pressed={unitFilter === 'ALL'}
            onClick={() => setUnitFilter('ALL')}
            className={unitFilter === 'ALL' ? 'folio-btn-primary' : 'folio-btn-secondary'}
            style={{ padding: '6px 12px', minHeight: 36, fontSize: '0.8rem' }}
          >
            All units ({deck.allHighAndTop5.length})
          </button>
          {UNITS.map((u) => {
            const count = deck.allHighAndTop5.filter((i) => i.unit === u).length;
            if (count === 0) return null;
            return (
              <button
                key={u}
                type="button"
                aria-pressed={unitFilter === u}
                onClick={() => setUnitFilter(u)}
                className={unitFilter === u ? 'folio-btn-primary' : 'folio-btn-secondary'}
                style={{ padding: '6px 12px', minHeight: 36, fontSize: '0.8rem' }}
              >
                {u} ({count})
              </button>
            );
          })}
        </div>
      )}

      {/* Items List */}
      {visibleItems.length === 0 ? (
        <div
          style={{
            padding: '14px 16px',
            borderRadius: 10,
            border: '1px solid var(--app-border)',
            background: 'var(--app-surface-raised)',
            color: 'var(--app-ink-secondary)',
            fontSize: '0.88rem',
          }}
        >
          No recurring HIGH-tier topics recorded specifically under {selectedUnit} in {subjectCode}. Switch to Top 5 to inspect the highest-frequency topics across all units.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {visibleItems.map((item) => {
            const answerTarget: UnifiedQuestionItem = {
              ...item.matchedQuestion,
              verdictLabel: item.evidenceLabel,
              citations: item.citations.length > 0 ? item.citations : item.matchedQuestion.citations,
              years: item.years.length > 0 ? item.years : item.matchedQuestion.years,
            };
            const answerHref = `#/${item.subject}/answer/${encodeURIComponent(answerTarget.id)}`;
            const showTopicLine = item.topic.trim().toLowerCase() !== item.question.trim().toLowerCase();

            return (
              <article
                key={item.id}
                style={{
                  padding: '14px 16px',
                  borderRadius: 12,
                  border: '1px solid var(--app-border)',
                  background: 'var(--app-surface-raised)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                {/* Meta Strip: Rank + Unit + Tier + Marks */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 7 }}>
                    {item.isTop5 && (
                      <span
                        style={{
                          padding: '3px 8px',
                          borderRadius: 6,
                          background: 'var(--action-primary)',
                          color: 'var(--action-primary-ink)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.73rem',
                          fontWeight: 700,
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        Top #{item.rank}
                      </span>
                    )}

                    <span
                      style={{
                        padding: '3px 8px',
                        borderRadius: 6,
                        background: 'var(--accent-soft)',
                        color: 'var(--app-ink)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                      }}
                    >
                      {item.unit}
                    </span>

                    <span
                      style={{
                        padding: '3px 8px',
                        borderRadius: 6,
                        background:
                          item.tier === 'HIGH' ? 'var(--badge-high-bg)' : 'var(--badge-med-bg)',
                        color:
                          item.tier === 'HIGH' ? 'var(--badge-high-ink)' : 'var(--badge-med-ink)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.73rem',
                        fontWeight: 700,
                      }}
                    >
                      {item.tier === 'HIGH' ? 'HIGH tier' : 'MEDIUM tier'}
                    </span>

                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.73rem',
                        color: 'var(--app-ink-muted)',
                      }}
                    >
                      {item.co} · {item.btl}
                    </span>
                  </div>

                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: 8,
                      border: '1px solid var(--app-border-strong)',
                      background: 'var(--app-surface)',
                      color: 'var(--app-ink)',
                      whiteSpace: 'nowrap',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {item.marksLabel}
                  </span>
                </div>

                {/* Question Title */}
                <div>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-sans)',
                      fontSize: '1.02rem',
                      fontWeight: 600,
                      lineHeight: 1.46,
                      color: 'var(--app-ink)',
                    }}
                  >
                    {item.question}
                  </h3>
                  {showTopicLine && (
                    <div
                      style={{
                        marginTop: 4,
                        fontSize: '0.82rem',
                        color: 'var(--app-ink-secondary)',
                      }}
                    >
                      Topic: {item.topic}
                    </div>
                  )}
                </div>

                {/* Verified Repeat Evidence & Years */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '6px 14px',
                    fontSize: '0.82rem',
                    color: 'var(--app-ink-secondary)',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--app-ink)', fontWeight: 500 }}>
                    <History size={14} aria-hidden="true" style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    <span>{item.evidenceLabel}</span>
                  </span>

                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Calendar size={13} aria-hidden="true" style={{ flexShrink: 0 }} />
                    <span>Repeat years: {item.yearsLabel}</span>
                  </span>

                  {item.sourceTags.length > 0 && (
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.73rem',
                        color: 'var(--app-ink-muted)',
                      }}
                    >
                      {item.sourceTags.join(' · ')}
                    </span>
                  )}
                </div>

                {/* Footer Actions */}
                <footer
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 8,
                    paddingTop: 10,
                    borderTop: '1px solid var(--app-border)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.73rem',
                      color: 'var(--app-ink-muted)',
                      minWidth: 0,
                      overflowWrap: 'anywhere',
                    }}
                  >
                    {item.citations.length > 0
                      ? `Paper refs: ${item.citations.join(', ')}`
                      : 'Source: Faculty bank / model set'}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    {onOpenUnit && (
                      <button
                        type="button"
                        className="folio-btn-secondary"
                        style={{ minHeight: 42, padding: '8px 12px', fontSize: '0.82rem' }}
                        onClick={() => onOpenUnit(item.unit)}
                      >
                        Open {item.unit} in bank
                      </button>
                    )}

                    <a
                      href={answerHref}
                      onClick={(e) => {
                        e.preventDefault();
                        onViewAnswer(answerTarget);
                      }}
                      className="btn-answer-green"
                      style={{ textDecoration: 'none', minHeight: 44 }}
                    >
                      <span>
                        View answer<span className="sr-only"> — {item.topic}</span>
                      </span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </footer>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
