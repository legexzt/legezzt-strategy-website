import React, { useMemo } from 'react';
import { BookOpen, Check, Play } from 'lucide-react';
import { UNITS } from '../data/befaData';
import { getQuestionsForSubject } from '../data/subjectBankRegistry';
import { computeGenericSubjectEstimator } from '../data/subjectEstimator';
import { SUBJECT_BY_CODE } from '../data/subjectsCatalog';
import type { UnitName } from '../types/befa';
import type { MlStudentState, SubjectCode } from '../types/app';

interface Props {
  subjectCode: SubjectCode;
  mlState: MlStudentState;
  onResumeUnit: (unit: UnitName) => void;
}

export const MyPreparationView: React.FC<Props> = ({
  subjectCode,
  mlState,
  onResumeUnit,
}) => {
  const subject = SUBJECT_BY_CODE.get(subjectCode)!;
  const subjectQuestions = useMemo(
    () => getQuestionsForSubject(subjectCode),
    [subjectCode]
  );

  const revisedSet = useMemo(() => new Set(mlState.revisedTopicIds), [mlState.revisedTopicIds]);
  const revisedBacktest = useMemo(
    () => computeGenericSubjectEstimator(subjectCode, 'HIGH', revisedSet),
    [subjectCode, revisedSet]
  );

  const { unitChecklist, revisedTotal, totalTopicsCount, answerViewsInSubject } = useMemo(() => {
    const allTopicIds = new Set<string>();
    const list = UNITS.map((u) => {
      const ids = Array.from(
        new Set(subjectQuestions.filter((q) => q.unit === u).map((q) => q.topicId))
      );
      ids.forEach((id) => allTopicIds.add(id));
      const rev = ids.filter((id) => revisedSet.has(id)).length;
      return {
        unit: u,
        revised: rev,
        total: ids.length,
        isComplete: ids.length > 0 && rev === ids.length,
      };
    });
    const revAll = Array.from(allTopicIds).filter((id) => revisedSet.has(id)).length;
    const viewsCount = Array.from(allTopicIds).filter((id) => (mlState.answerViewCounts[id] ?? 0) > 0).length;
    return {
      unitChecklist: list,
      revisedTotal: revAll,
      totalTopicsCount: Math.max(1, allTopicIds.size),
      answerViewsInSubject: viewsCount,
    };
  }, [subjectQuestions, revisedSet, mlState.answerViewCounts]);

  const unitsCompletedCount = unitChecklist.filter((u) => u.isComplete).length;
  const nextPendingUnit =
    unitChecklist.find((u) => u.total > 0 && u.revised < u.total)?.unit ?? 'Unit I';
  const ringPct = Math.round((revisedTotal / totalTopicsCount) * 100);
  const isEmpty = revisedTotal === 0 && answerViewsInSubject === 0;

  return (
    <section aria-labelledby="study-progress-heading">
      <div style={{ marginBottom: 20 }}>
        <h1
          id="study-progress-heading"
          className="serif-heading"
          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', margin: 0 }}
        >
          Study progress
        </h1>
        <p style={{ margin: '6px 0 0', color: 'var(--app-ink-secondary)', fontSize: '0.94rem', maxWidth: '68ch' }}>
          {subject.name} ({subjectCode}) · {totalTopicsCount} revision groups covering {subject.topicCount} syllabus topics across {subject.unitCount} units.
        </p>
      </div>

      {/* Empty State Banner when user has no activity yet */}
      {isEmpty && (
        <div
          className="folio-card"
          style={{
            padding: 22,
            marginBottom: 18,
            background: 'var(--accent-soft)',
            borderColor: 'var(--app-border-strong)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div>
            <h2 className="serif-heading" style={{ fontSize: '1.25rem', margin: '0 0 4px' }}>
              No revision recorded yet for {subjectCode}
            </h2>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--app-ink-secondary)', lineHeight: 1.5, maxWidth: '62ch' }}>
              Open any question in the Question bank and click &ldquo;Mark as revised&rdquo; to track unit-by-unit progress in this browser.
            </p>
          </div>
          <button
            type="button"
            className="folio-btn-primary"
            onClick={() => onResumeUnit('Unit I')}
          >
            <BookOpen size={16} />
            <span>Open Unit I questions</span>
          </button>
        </div>
      )}

      {/* Summary & Unit Checklist */}
      <div className="folio-card" style={{ padding: 22 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 20,
            alignItems: 'center',
            marginBottom: 22,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <svg width="108" height="108" viewBox="0 0 100 100" aria-label={`${ringPct}% revision groups revised`}>
              <circle cx="50" cy="50" r="42" fill="none" stroke="var(--app-border-strong)" strokeWidth="9" />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="var(--action-primary)"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={`${(ringPct / 100) * 264} 264`}
                transform="rotate(-90 50 50)"
              />
              <text x="50" y="48" textAnchor="middle" fill="var(--app-ink)" fontFamily="Newsreader, serif" fontSize="20" fontWeight="600">
                {ringPct}%
              </text>
              <text x="50" y="63" textAnchor="middle" fill="var(--app-ink-muted)" fontSize="9.5">
                {unitsCompletedCount}/5 units
              </text>
            </svg>

            <div>
              <div style={{ fontSize: '1.12rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
                {revisedTotal} of {totalTopicsCount} revision groups revised
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--app-ink-secondary)', marginTop: 4 }}>
                {answerViewsInSubject} answer sheet{answerViewsInSubject === 1 ? '' : 's'} opened · Preferred mode:{' '}
                <span style={{ textTransform: 'capitalize' }}>
                  {mlState.preferredDifficulty}, {mlState.preferredLength}
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              padding: 16,
              borderRadius: 12,
              border: '1px solid var(--app-border)',
              background: 'var(--app-surface-raised)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--app-ink-muted)', marginBottom: 4 }}>
              REVISED TOPICS IN PAST PAPERS
            </div>
            <div style={{ fontSize: '1.08rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
              {revisedTotal === 0
                ? '0 archived paper overlap yet'
                : `${revisedBacktest.minBacktest} – ${revisedBacktest.maxBacktest} / 60 historical range`}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--app-ink-secondary)', marginTop: 4, lineHeight: 1.45 }}>
              Measures historical overlap of your revised syllabus topics across {revisedBacktest.paperCount} archived papers.
            </div>
          </div>
        </div>

        {/* 5-Unit Progress Checklist */}
        <h2 className="serif-heading" style={{ fontSize: '1.25rem', margin: '0 0 12px' }}>
          Unit checklist
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: 10,
            marginBottom: 18,
          }}
        >
          {unitChecklist.map((u) => (
            <button
              key={u.unit}
              type="button"
              onClick={() => onResumeUnit(u.unit)}
              className="folio-card-interactive"
              style={{
                padding: '12px 12px',
                borderRadius: 10,
                border: '1px solid var(--app-border-strong)',
                background: u.isComplete ? 'var(--accent-soft)' : 'var(--app-surface-raised)',
                color: 'var(--app-ink)',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem' }}>
                <span>{u.unit}</span>
                {u.isComplete && <Check size={14} />}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--app-ink-secondary)', marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>
                {u.revised} / {u.total} revised
              </div>
            </button>
          ))}
        </div>

        <button
          type="button"
          className="folio-btn-primary"
          onClick={() => onResumeUnit(nextPendingUnit)}
        >
          <Play size={16} />
          <span>{revisedTotal === 0 ? `Start with ${nextPendingUnit}` : `Continue with ${nextPendingUnit}`}</span>
        </button>
      </div>
    </section>
  );
};
