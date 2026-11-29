import React, { useMemo, useState } from 'react';
import { Award, Check, Flame, Search, Shuffle } from 'lucide-react';
import { UNITS } from '../data/befaData';
import { getQuestionsForSubject } from '../data/subjectBankRegistry';
import { computeSubjectUnitProjection } from '../data/subjectEstimator';
import type { QuestionKind, UnitName } from '../types/befa';
import type { MlStudentState, SubjectCode } from '../types/app';
import type { UnifiedQuestionItem } from '../types/subjectBank';
import { LaurelZCrest } from './MarksCrest';
import { RepeatHistoryDrawer } from './RepeatHistoryDrawer';

interface Props {
  subjectCode: SubjectCode;
  selectedUnit: UnitName;
  selectedKind: QuestionKind;
  activeQuestionId: string | null;
  mlState: MlStudentState;
  onChangeUnit: (unit: UnitName) => void;
  onChangeKind: (kind: QuestionKind) => void;
  onInspectQuestion: (item: UnifiedQuestionItem) => void;
  onViewAnswer: (item: UnifiedQuestionItem) => void;
}

export const QuestionBankView: React.FC<Props> = ({
  subjectCode,
  selectedUnit,
  selectedKind,
  activeQuestionId,
  mlState,
  onChangeUnit,
  onChangeKind,
  onInspectQuestion,
  onViewAnswer,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const subjectQuestions = useMemo(
    () => getQuestionsForSubject(subjectCode).filter((q) => q.subject === subjectCode),
    [subjectCode]
  );
  const subjectSaqs = useMemo(
    () => subjectQuestions.filter((q) => q.kind === 'SAQ'),
    [subjectQuestions]
  );
  const subjectLaqs = useMemo(
    () => subjectQuestions.filter((q) => q.kind === 'LAQ'),
    [subjectQuestions]
  );
  const laqMarksLabel = useMemo(() => {
    const uniq = Array.from(new Set(subjectLaqs.map((q) => q.marks))).sort((a, b) => a - b);
    return uniq.length > 0 ? uniq.map((m) => `${m}M`).join(' / ') : 'Essay';
  }, [subjectLaqs]);

  const revisedSet = useMemo(() => new Set(mlState.revisedTopicIds), [mlState.revisedTopicIds]);
  const unitProjection = useMemo(
    () => computeSubjectUnitProjection(subjectCode, selectedUnit),
    [subjectCode, selectedUnit]
  );

  const { highItems, randomItems } = useMemo(() => {
    const source = selectedKind === 'SAQ' ? subjectSaqs : subjectLaqs;
    const qLower = searchQuery.trim().toLowerCase();
    const unitFiltered = source.filter((item) => {
      if (item.unit !== selectedUnit) return false;
      if (
        qLower &&
        !item.question.toLowerCase().includes(qLower) &&
        !item.topicName.toLowerCase().includes(qLower)
      ) {
        return false;
      }
      return true;
    });

    return {
      highItems: unitFiltered.filter((i) => i.bucket === 'HIGH'),
      randomItems: unitFiltered.filter((i) => i.bucket === 'RANDOM'),
    };
  }, [subjectSaqs, subjectLaqs, selectedUnit, selectedKind, searchQuery]);

  const saqCount = useMemo(
    () => subjectSaqs.filter((q) => q.unit === selectedUnit).length,
    [subjectSaqs, selectedUnit]
  );
  const laqCount = useMemo(
    () => subjectLaqs.filter((q) => q.unit === selectedUnit).length,
    [subjectLaqs, selectedUnit]
  );

  const renderQuestionRow = (item: UnifiedQuestionItem, index: number) => {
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
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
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
                      item.bucket === 'HIGH'
                        ? 'var(--badge-high-bg)'
                        : item.tier === 'MEDIUM'
                          ? 'var(--badge-med-bg)'
                          : 'var(--badge-low-bg)',
                    color:
                      item.bucket === 'HIGH'
                        ? 'var(--badge-high-ink)'
                        : item.tier === 'MEDIUM'
                          ? 'var(--badge-med-ink)'
                          : 'var(--badge-low-ink)',
                    fontWeight: 700,
                  }}
                >
                  {item.bucket === 'HIGH' ? 'HIGH' : item.isNew ? 'NEW' : item.tier}
                </span>
                <span style={{ color: 'var(--app-ink-muted)' }}>
                  {item.co} · {item.btl}
                </span>
                <span style={{ color: 'var(--app-ink-secondary)' }}>
                  {item.predictionPct !== null ? `${item.predictionPct}% radar` : 'no repeat data'}
                </span>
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
  };

  return (
    <section aria-labelledby="qbank-heading">
      <div
        className="folio-card"
        style={{
          padding: '20px 22px',
          marginBottom: 16,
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
          {subjectCode} Full Bank · {selectedUnit}
        </h1>
        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--app-ink-secondary)' }}>
          Complete merged Question Bank + past papers ({saqCount + laqCount} questions in {selectedUnit}). Questions only until View Answer is clicked.
        </p>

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

        <div
          style={{
            marginTop: 8,
            display: 'inline-grid',
            gridTemplateColumns: '1fr 1fr',
            borderRadius: 12,
            border: '1px solid var(--app-border)',
            background: 'var(--app-bg)',
            padding: 4,
            width: 'min(360px, 100%)',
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
            LAQ ({laqMarksLabel}) · {laqCount}
          </button>
        </div>
      </div>

      {/* Rank Projection on Unit Click (§5) */}
      <div
        className="folio-card"
        style={{
          padding: '14px 18px',
          marginBottom: 16,
          background: 'var(--accent-soft)',
          borderColor: 'var(--app-border-strong)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 11,
              background: 'var(--action-primary)',
              color: 'var(--action-primary-ink)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-serif)',
              fontSize: '1.45rem',
              fontWeight: 600,
              flexShrink: 0,
            }}
          >
            {unitProjection.unitStandaloneRank}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: '0.93rem' }}>
              <Award size={15} />
              <span>
                If you study {selectedUnit} answers → {unitProjection.unitStandaloneMarks} marks / 60 → Rank {unitProjection.unitStandaloneRank}
              </span>
            </div>
            <div style={{ fontSize: '0.79rem', color: 'var(--app-ink-secondary)', marginTop: 3 }}>
              {unitProjection.note}
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 14 }}>
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 12px',
            borderRadius: 10,
            border: '1px solid var(--app-border)',
            background: 'var(--app-surface)',
            minWidth: 220,
            flex: '1 1 240px',
            maxWidth: 360,
          }}
        >
          <Search size={15} style={{ color: 'var(--app-ink-muted)' }} />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search all ${selectedUnit} ${selectedKind}s...`}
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

      {/* SECTION 1: HIGH-PRIORITY QUESTIONS FIRST (§4) */}
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Flame size={17} style={{ color: 'var(--accent-glow)' }} />
            <h2 className="serif-heading" style={{ fontSize: '1.28rem', margin: 0 }}>
              1. High-Probability Questions ({highItems.length})
            </h2>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--badge-high-ink)' }}>
            HIGH PRIORITY — YE AA SAKTA HAI
          </span>
        </div>

        {highItems.length === 0 ? (
          <div className="folio-card" style={{ padding: 18, color: 'var(--app-ink-secondary)', fontSize: '0.88rem' }}>
            No HIGH-tier {selectedKind} items matched your filter in {selectedUnit}.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {highItems.map((item, idx) => renderQuestionRow(item, idx))}
          </div>
        )}
      </div>

      {/* SECTION 2: RANDOM / WILDCARD QUESTIONS SEPARATELY (§4) */}
      {randomItems.length > 0 && (
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 10,
              paddingTop: 12,
              borderTop: '1px solid var(--app-border)',
              gap: 8,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Shuffle size={16} style={{ color: 'var(--badge-med-ink)' }} />
              <h2 className="serif-heading" style={{ fontSize: '1.22rem', margin: 0 }}>
                2. Yaad kar liye to randomly aa sakta hai ({randomItems.length})
              </h2>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--app-ink-muted)' }}>
              MEDIUM / LOW / NEW / QUESTION BANK
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {randomItems.map((item, idx) => renderQuestionRow(item, idx))}
          </div>
        </div>
      )}
    </section>
  );
};
