import React, { useMemo } from 'react';
import { Check, Play } from 'lucide-react';
import { UNITS } from '../data/befaData';
import { getQuestionsForSubject } from '../data/subjectBankRegistry';
import { computeGenericSubjectEstimator } from '../data/subjectEstimator';
import { SUBJECT_BY_CODE } from '../data/subjectsCatalog';
import type { RankLetter, UnitName } from '../types/befa';
import type { MlStudentState, SubjectCode } from '../types/app';

interface Props {
  subjectCode: SubjectCode;
  mlState: MlStudentState;
  onSelectTargetGrade: (grade: RankLetter) => void;
  onResumeUnit: (unit: UnitName) => void;
}

const TARGET_THRESHOLDS: Array<{ grade: RankLetter; marks: string; note: string }> = [
  { grade: 'S', marks: '54–60 / 60', note: 'All HIGH + MEDIUM + buffer topics' },
  { grade: 'A', marks: '46–53 / 60', note: 'All HIGH-tier anchor topics' },
  { grade: 'B', marks: '38–45 / 60', note: 'Strong multi-unit HIGH coverage' },
  { grade: 'C', marks: '30–37 / 60', note: 'Solid mid-band pass cushion' },
  { grade: 'D', marks: '24–29 / 60', note: '40% SEE pass mark zone' },
  { grade: 'E', marks: '< 24 / 60', note: 'Below pass margin — add HIGH LAQs' },
];

export const MyPreparationView: React.FC<Props> = ({
  subjectCode,
  mlState,
  onSelectTargetGrade,
  onResumeUnit,
}) => {
  const subject = SUBJECT_BY_CODE.get(subjectCode)!;
  const subjectQuestions = useMemo(
    () => getQuestionsForSubject(subjectCode),
    [subjectCode]
  );

  const revisedSet = useMemo(() => new Set(mlState.revisedTopicIds), [mlState.revisedTopicIds]);
  const currentEstimate = useMemo(
    () => computeGenericSubjectEstimator(subjectCode, 'HIGH', revisedSet),
    [subjectCode, revisedSet]
  );

  const { unitChecklist, revisedTotal, totalTopicsCount } = useMemo(() => {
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
        isComplete: ids.length > 0 && rev >= Math.ceil(ids.length * 0.6),
      };
    });
    const revAll = Array.from(allTopicIds).filter((id) => revisedSet.has(id)).length;
    return {
      unitChecklist: list,
      revisedTotal: revAll,
      totalTopicsCount: Math.max(1, allTopicIds.size),
    };
  }, [subjectQuestions, revisedSet]);

  const unitsRevisedCount = unitChecklist.filter((u) => u.isComplete).length;
  const nextPendingUnit = unitChecklist.find((u) => !u.isComplete)?.unit ?? mlState.lastActiveUnit;
  const ringPct = Math.round((revisedTotal / totalTopicsCount) * 100);

  return (
    <section aria-labelledby="prep-heading">
      <div style={{ marginBottom: 18 }}>
        <h1
          id="prep-heading"
          className="serif-heading"
          style={{ fontSize: 'clamp(1.7rem, 3vw, 2.35rem)', margin: 0 }}
        >
          {subjectCode} · My preparation
        </h1>
        <p style={{ margin: '5px 0 0', color: 'var(--app-ink-secondary)', fontSize: '0.94rem' }}>
          Hello{mlState.studentName ? `, ${mlState.studentName}` : ''}. Track {subject.name} revised topics against extracted past-paper backtests.
        </p>
      </div>

      {/* Target Grade Selector (S / A / B / C / D / E) */}
      <div className="folio-card" style={{ padding: 18, marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Target grade</span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(['S', 'A', 'B', 'C', 'D', 'E'] as RankLetter[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => onSelectTargetGrade(g)}
                className={mlState.targetGrade === g ? 'folio-btn-primary' : 'folio-btn-secondary'}
                style={{ minWidth: 42, padding: '8px 12px', fontFamily: 'var(--font-serif)', fontSize: '1.05rem' }}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Progress Ring + Unit Stepper */}
      <div className="folio-card" style={{ padding: 20, marginBottom: 16 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 20,
            alignItems: 'center',
            marginBottom: 18,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <svg width="108" height="108" viewBox="0 0 100 100" aria-label={`${ringPct}% topics revised`}>
              <circle cx="50" cy="50" r="42" fill="none" stroke="var(--app-border)" strokeWidth="9" />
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
                {unitsRevisedCount}/5
              </text>
              <text x="50" y="63" textAnchor="middle" fill="var(--app-ink-muted)" fontSize="9.5">
                units ready
              </text>
            </svg>

            <div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                {revisedTotal} of {totalTopicsCount} question clusters revised
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--app-ink-secondary)', marginTop: 4 }}>
                Current projected score: <strong>{currentEstimate.confirmedMarks} / 60</strong> (Rank{' '}
                <strong>{currentEstimate.rank}</strong>)
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--app-ink-muted)', marginTop: 4 }}>
                ML Profile: {mlState.preferredDifficulty}/{mlState.preferredLength} mode ·{' '}
                {Object.keys(mlState.answerViewCounts).length} answers viewed
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {TARGET_THRESHOLDS.map((t) => (
              <div
                key={t.grade}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  padding: '6px 10px',
                  borderRadius: 8,
                  background: mlState.targetGrade === t.grade ? 'var(--accent-soft)' : 'transparent',
                  fontSize: '0.8rem',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                  Rank {t.grade} ({t.marks})
                </span>
                <span style={{ color: 'var(--app-ink-secondary)' }}>{t.note}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 5-Unit Progress Chips */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: 8,
            marginBottom: 16,
          }}
        >
          {unitChecklist.map((u) => (
            <button
              key={u.unit}
              type="button"
              onClick={() => onResumeUnit(u.unit)}
              style={{
                padding: '10px 10px',
                borderRadius: 10,
                border: '1px solid var(--app-border)',
                background: u.isComplete ? 'var(--accent-soft)' : 'var(--app-bg-elevated)',
                color: 'var(--app-ink)',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.84rem' }}>
                <span>{u.unit}</span>
                {u.isComplete && <Check size={14} />}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--app-ink-secondary)', marginTop: 3 }}>
                {u.revised}/{u.total} revised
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
          <span>Resume revision ({nextPendingUnit})</span>
        </button>
      </div>
    </section>
  );
};
