import React, { useMemo, useState } from 'react';
import { BookOpen, Check, ChevronDown, ChevronUp, Layers, Search, X } from 'lucide-react';
import { UNITS } from '../data/befaData';
import { getQuestionsForSubject } from '../data/subjectBankRegistry';
import { computeSubjectUnitProjection } from '../data/subjectEstimator';
import type { QuestionKind, UnitName } from '../types/befa';
import type { MlStudentState, SubjectCode } from '../types/app';
import type { UnifiedQuestionItem } from '../types/subjectBank';
import { LaurelZCrest } from './MarksCrest';
import { RepeatHistoryDrawer } from './RepeatHistoryDrawer';
import { SabseImportantSection } from './SabseImportantSection';

export type QuestionKindFilter = 'ALL' | QuestionKind;

interface Props {
  subjectCode: SubjectCode;
  selectedUnit: UnitName;
  selectedKind: QuestionKindFilter;
  activeQuestionId: string | null;
  mlState: MlStudentState;
  onChangeUnit: (unit: UnitName) => void;
  onChangeKind: (kind: QuestionKindFilter) => void;
  onInspectQuestion: (item: UnifiedQuestionItem) => void;
  onToggleRevised: (topicId: string) => void;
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
  onToggleRevised,
  onViewAnswer,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(activeQuestionId);

  const subjectQuestions = useMemo(
    () => getQuestionsForSubject(subjectCode).filter((q) => q.subject === subjectCode),
    [subjectCode]
  );
  const unitQuestions = useMemo(
    () => subjectQuestions.filter((q) => q.unit === selectedUnit),
    [subjectQuestions, selectedUnit]
  );
  const unitSaqCount = useMemo(
    () => unitQuestions.filter((q) => q.kind === 'SAQ').length,
    [unitQuestions]
  );
  const unitLaqCount = useMemo(
    () => unitQuestions.filter((q) => q.kind === 'LAQ').length,
    [unitQuestions]
  );

  const laqMarksLabel = useMemo(() => {
    const uniq = Array.from(
      new Set(subjectQuestions.filter((q) => q.kind === 'LAQ').map((q) => q.marks))
    ).sort((a, b) => a - b);
    return uniq.length > 0 ? `${uniq.join(' / ')} marks` : 'essay marks';
  }, [subjectQuestions]);

  const revisedSet = useMemo(() => new Set(mlState.revisedTopicIds), [mlState.revisedTopicIds]);
  const unitProjection = useMemo(
    () => computeSubjectUnitProjection(subjectCode, selectedUnit),
    [subjectCode, selectedUnit]
  );

  const { priorityItems, practiceItems } = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    const filtered = unitQuestions.filter((item) => {
      if (selectedKind !== 'ALL' && item.kind !== selectedKind) return false;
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
      priorityItems: filtered.filter((i) => i.bucket === 'HIGH'),
      practiceItems: filtered.filter((i) => i.bucket === 'RANDOM'),
    };
  }, [unitQuestions, selectedKind, searchQuery]);

  const toggleDetails = (item: UnifiedQuestionItem) => {
    const nextOpen = expandedId === item.id ? null : item.id;
    setExpandedId(nextOpen);
    if (nextOpen) {
      onInspectQuestion(item);
    }
  };

  const renderQuestionCard = (item: UnifiedQuestionItem, index: number) => {
    const isExpanded = expandedId === item.id;
    const isRevised = revisedSet.has(item.topicId);
    const tierLabel =
      item.bucket === 'HIGH'
        ? 'Frequently tested'
        : item.isNew
          ? 'New syllabus'
          : item.tier === 'MEDIUM'
            ? 'Medium priority'
            : 'Bank / practice';

    return (
      <article
        key={item.id}
        className={`q-row-card ${isExpanded ? 'is-active' : ''}`}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flex: 1, minWidth: 0 }}>
            <span
              style={{
                flexShrink: 0,
                minWidth: 30,
                height: 30,
                borderRadius: 8,
                background: 'var(--accent-soft)',
                color: 'var(--app-ink)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                fontWeight: 700,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {index + 1}
            </span>

            <div style={{ minWidth: 0, flex: 1 }}>
              <h3
                className="q-row-title"
                style={{
                  margin: 0,
                  fontSize: '1.04rem',
                  fontWeight: 600,
                  lineHeight: 1.48,
                  color: 'var(--app-ink)',
                }}
              >
                {item.question}
              </h3>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  flexWrap: 'wrap',
                  marginTop: 8,
                  fontSize: '0.76rem',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                <span
                  style={{
                    padding: '2px 8px',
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
                  {tierLabel}
                </span>
                <span style={{ color: 'var(--app-ink-muted)' }}>
                  {item.co} · {item.btl}
                </span>
                <span style={{ color: 'var(--app-ink-secondary)', fontFamily: 'var(--font-sans)' }}>
                  {item.verdictLabel}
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
              border: '1px solid var(--app-border-strong)',
              color: 'var(--app-ink-secondary)',
              whiteSpace: 'nowrap',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {item.marks} marks
          </span>
        </div>

        {/* Clean non-nested action bar */}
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
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              aria-expanded={isExpanded}
              onClick={() => toggleDetails(item)}
              className="folio-btn-secondary"
              style={{ padding: '7px 12px', minHeight: 38, fontSize: '0.82rem' }}
            >
              {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              <span>{isExpanded ? 'Hide details' : 'View details'}</span>
            </button>

            <button
              type="button"
              aria-pressed={isRevised}
              onClick={() => onToggleRevised(item.topicId)}
              className={isRevised ? 'folio-btn-primary' : 'folio-btn-secondary'}
              style={{ padding: '7px 12px', minHeight: 38, fontSize: '0.82rem' }}
            >
              <Check size={14} />
              <span>{isRevised ? 'Revised' : 'Mark as revised'}</span>
            </button>
          </div>

          <button
            type="button"
            className="btn-answer-green"
            style={{ minHeight: 40 }}
            onClick={() => onViewAnswer(item)}
          >
            <span>View answer</span>
          </button>
        </div>

        {isExpanded && (
          <RepeatHistoryDrawer
            item={item}
            mlState={mlState}
            onViewAnswer={onViewAnswer}
          />
        )}
      </article>
    );
  };

  return (
    <section aria-labelledby="qbank-heading">
      <div
        className="folio-card"
        style={{
          padding: '22px 24px',
          marginBottom: 16,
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
          id="qbank-heading"
          className="serif-heading"
          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)', margin: 0 }}
        >
          Question bank
        </h1>
        <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--app-ink-secondary)', fontVariantNumeric: 'tabular-nums' }}>
          {subjectCode} · {selectedUnit} ({unitQuestions.length} questions: {unitSaqCount} SAQ · {unitLaqCount} LAQ)
        </p>

        {/* Unit switcher */}
        <div
          role="group"
          aria-label="Filter by syllabus unit"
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
              aria-pressed={selectedUnit === u}
              onClick={() => onChangeUnit(u)}
              className={selectedUnit === u ? 'folio-btn-primary' : 'folio-btn-secondary'}
              style={{ padding: '8px 14px', minHeight: 40, fontSize: '0.84rem', whiteSpace: 'nowrap' }}
            >
              {u}
            </button>
          ))}
        </div>

        {/* Question type filter */}
        <div
          role="group"
          aria-label="Filter by question format"
          style={{
            marginTop: 8,
            display: 'inline-grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            borderRadius: 12,
            border: '1px solid var(--app-border-strong)',
            background: 'var(--app-bg)',
            padding: 4,
            gap: 4,
            width: 'min(620px, 100%)',
          }}
        >
          {(
            [
              { key: 'ALL', label: `All questions · ${unitQuestions.length}` },
              { key: 'SAQ', label: `Short answers · 2 marks (${unitSaqCount})` },
              { key: 'LAQ', label: `Long answers · ${laqMarksLabel} (${unitLaqCount})` },
            ] as Array<{ key: QuestionKindFilter; label: string }>
          ).map((opt) => {
            const active = selectedKind === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeKind(opt.key)}
                style={{
                  padding: '9px 10px',
                  minHeight: 40,
                  borderRadius: 9,
                  border: 'none',
                  fontWeight: 600,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  background: active ? 'var(--action-primary)' : 'transparent',
                  color: active ? 'var(--action-primary-ink)' : 'var(--app-ink-secondary)',
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* First block above full bank: Sabse Important — Exam Mein Aane Wale */}
      <SabseImportantSection
        subjectCode={subjectCode}
        placement="question-bank"
        selectedUnit={selectedUnit}
        onViewAnswer={onViewAnswer}
      />

      {/* Neutral Unit-Coverage Summary */}
      <div
        className="folio-card"
        style={{
          padding: '14px 18px',
          marginBottom: 16,
          background: 'var(--accent-soft)',
          borderColor: 'var(--app-border-strong)',
          display: 'flex',
          alignItems: 'flex-start',
          gap: 12,
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            background: 'var(--action-primary)',
            color: 'var(--action-primary-ink)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            marginTop: 2,
          }}
        >
          <Layers size={18} />
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--app-ink)' }}>
            {selectedUnit} coverage · {unitProjection.unitTopicsCount} syllabus topics ({unitProjection.highTopicsCount} recurring HIGH)
          </div>
          <div style={{ fontSize: '0.84rem', color: 'var(--app-ink-secondary)', marginTop: 3, lineHeight: 1.5 }}>
            {unitProjection.note}
          </div>
        </div>
      </div>

      {/* Accessible Search Questions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
        <label
          htmlFor="qbank-search-input"
          style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--app-ink)' }}
        >
          Search questions
        </label>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 12px',
            borderRadius: 10,
            border: '1px solid var(--app-border-strong)',
            background: 'var(--app-surface)',
            flex: '1 1 260px',
            maxWidth: 420,
            minHeight: 42,
          }}
        >
          <Search size={16} style={{ color: 'var(--app-ink-muted)', flexShrink: 0 }} />
          <input
            id="qbank-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Filter ${selectedUnit} questions or topics...`}
            style={{
              border: 'none',
              background: 'transparent',
              color: 'var(--app-ink)',
              fontSize: '0.9rem',
              width: '100%',
              outline: 'none',
            }}
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchQuery('')}
              style={{
                border: 'none',
                background: 'transparent',
                color: 'var(--app-ink-muted)',
                display: 'inline-flex',
                padding: 4,
                cursor: 'pointer',
              }}
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* SECTION 1: STUDY PRIORITY */}
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            marginBottom: 12,
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookOpen size={17} style={{ color: 'var(--accent)' }} />
            <h2 className="serif-heading" style={{ fontSize: '1.3rem', margin: 0 }}>
              Study priority ({priorityItems.length})
            </h2>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--badge-high-ink)' }}>
            RECURRING IN ARCHIVED PAPERS + BANKS
          </span>
        </div>

        {priorityItems.length === 0 ? (
          <div className="folio-card" style={{ padding: 18, color: 'var(--app-ink-secondary)', fontSize: '0.9rem' }}>
            No recurring priority items matched your filter in {selectedUnit}.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {priorityItems.map((item, idx) => renderQuestionCard(item, idx))}
          </div>
        )}
      </div>

      {/* SECTION 2: MORE PRACTICE */}
      {practiceItems.length > 0 && (
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              marginBottom: 12,
              paddingTop: 14,
              borderTop: '1px solid var(--app-border)',
              gap: 8,
              flexWrap: 'wrap',
            }}
          >
            <h2 className="serif-heading" style={{ fontSize: '1.25rem', margin: 0 }}>
              More practice ({practiceItems.length})
            </h2>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--app-ink-muted)' }}>
              MEDIUM / LOW / NEW / QUESTION BANK
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {practiceItems.map((item, idx) => renderQuestionCard(item, idx))}
          </div>
        </div>
      )}
    </section>
  );
};
