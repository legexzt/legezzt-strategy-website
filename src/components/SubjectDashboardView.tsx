import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarClock,
  ChevronDown,
  FileText,
  Play,
  Sparkles,
} from 'lucide-react';
import { type StudyPreset } from '../data/estimator';
import { getQuestionsForSubject } from '../data/subjectBankRegistry';
import { computeGenericSubjectEstimator } from '../data/subjectEstimator';
import { getDiagramsForSubject, getFormulasForSubject } from '../data/subjectFormulas';
import { SUBJECT_BY_CODE } from '../data/subjectsCatalog';
import type { UnitName } from '../types/befa';
import type { MlStudentState, ScreenId, SubjectCode } from '../types/app';
import type { UnifiedQuestionItem } from '../types/subjectBank';
import { LordsHeaderMark } from './MarksCrest';
import { SabseImportantSection } from './SabseImportantSection';
import { SubjectArtwork } from './SubjectArtwork';

interface Props {
  subjectCode: SubjectCode;
  mlState: MlStudentState;
  onNavigate: (screen: ScreenId, opts?: { unit?: UnitName; kind?: 'SAQ' | 'LAQ' }) => void;
  onViewAnswer: (item: UnifiedQuestionItem) => void;
}

export const SubjectDashboardView: React.FC<Props> = ({
  subjectCode,
  mlState,
  onNavigate,
  onViewAnswer,
}) => {
  const subject = SUBJECT_BY_CODE.get(subjectCode)!;
  const [preset, setPreset] = useState<Exclude<StudyPreset, 'CUSTOM'>>('HIGH');

  const subjectQuestions = useMemo(
    () => getQuestionsForSubject(subjectCode),
    [subjectCode]
  );
  const formulaCount = useMemo(
    () => getFormulasForSubject(subjectCode).length,
    [subjectCode]
  );
  const diagramCount = useMemo(
    () => getDiagramsForSubject(subjectCode).length,
    [subjectCode]
  );

  const subjectEstimate = useMemo(
    () => computeGenericSubjectEstimator(subjectCode, preset),
    [subjectCode, preset]
  );

  const { unitStats, revisedInSubject, totalSubjectTopicKeys } = useMemo(() => {
    const revisedSet = new Set(mlState.revisedTopicIds);
    const uniqueAll = new Set<string>();
    const stats = subject.units.map((u) => {
      const unitQuestions = subjectQuestions.filter((q) => q.unit === u.unit);
      const unitTopicIds = Array.from(new Set(unitQuestions.map((q) => q.topicId)));
      unitTopicIds.forEach((tid) => uniqueAll.add(tid));
      const revised = unitTopicIds.filter((tid) => revisedSet.has(tid)).length;
      return {
        unit: u.unit,
        title: u.title,
        syllabusTopics: u.topicCount,
        totalQuestions: unitQuestions.length,
        high: u.highCount,
        revised,
        unitTopicCount: Math.max(unitTopicIds.length, 1),
      };
    });
    const revisedAll = Array.from(uniqueAll).filter((tid) => revisedSet.has(tid)).length;
    return {
      unitStats: stats,
      revisedInSubject: revisedAll,
      totalSubjectTopicKeys: uniqueAll.size || subject.revisionGroupCount,
    };
  }, [subject, subjectQuestions, mlState.revisedTopicIds]);

  const hasRevisionActivity = revisedInSubject > 0 || mlState.events.some((e) => e.subject === subjectCode);
  const resumeUnit = hasRevisionActivity ? (mlState.lastActiveUnit || 'Unit I') : 'Unit I';
  const primaryActionLabel = hasRevisionActivity
    ? `Continue revision (${resumeUnit})`
    : 'Start with Unit I';

  return (
    <section aria-labelledby="subject-overview-heading">
      {/* Subject Hero */}
      <div
        className="folio-card"
        style={{
          padding: '18px 22px',
          marginBottom: 18,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 20,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            borderRadius: 14,
            overflow: 'hidden',
            background: '#111513',
            padding: 12,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 142,
            border: '1px solid var(--app-border)',
          }}
        >
          <div style={{ width: '100%', maxWidth: 230, height: 132 }}>
            <SubjectArtwork code={subject.code} />
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
            <LordsHeaderMark />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                padding: '3px 10px',
                borderRadius: 999,
                background: 'var(--badge-high-bg)',
                color: 'var(--badge-high-ink)',
                fontWeight: 700,
              }}
            >
              {subject.code} · {subject.examDate} · {subject.examTime}
            </span>
          </div>

          <h1
            id="subject-overview-heading"
            className="serif-heading"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', margin: 0 }}
          >
            {subject.name}
          </h1>
          <p
            style={{
              margin: '8px 0 18px',
              color: 'var(--app-ink-secondary)',
              fontSize: '0.94rem',
              lineHeight: 1.55,
              maxWidth: '68ch',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {subject.unitCount} units · {subject.topicCount} syllabus topics ({subject.revisionGroupCount} revision groups) ·{' '}
            {subject.questionsExtracted} extracted past-paper Qs · {subject.bankQuestionCount} total bank questions.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="folio-btn-primary"
              onClick={() => onNavigate('question-bank', { unit: resumeUnit })}
            >
              <Play size={16} />
              <span>{primaryActionLabel}</span>
            </button>
            <button
              type="button"
              className="folio-btn-secondary"
              onClick={() => onNavigate('my-preparation')}
            >
              <BarChart3 size={16} />
              <span>Study progress</span>
            </button>
          </div>
        </div>
      </div>

      {/* Prominent TOP section: Sabse Important — Exam Mein Aane Wale */}
      <SabseImportantSection
        subjectCode={subjectCode}
        placement="dashboard"
        onViewAnswer={onViewAnswer}
        onOpenUnit={(u) => onNavigate('question-bank', { unit: u })}
      />

      {/* 4 Study Section Quick-Action Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))',
          gap: 12,
          marginBottom: 24,
        }}
      >
        {[
          {
            label: 'Question bank',
            sub: `${subject.unitCount} units · ${subject.bankQuestionCount} bank questions`,
            icon: <BookOpen size={18} />,
            screen: 'question-bank' as ScreenId,
          },
          {
            label: 'Past papers',
            sub: `${subject.papersUsed} archived past paper${subject.papersUsed === 1 ? '' : 's'}`,
            icon: <FileText size={18} />,
            screen: 'model-papers' as ScreenId,
          },
          {
            label: 'Revision notes',
            sub: `Keywords · Notes · ${formulaCount} formulas · ${diagramCount} diagrams`,
            icon: <Sparkles size={18} />,
            screen: 'revision-desk' as ScreenId,
          },
          {
            label: 'Study plan',
            sub: '30m, 1h, and 2h focused queues',
            icon: <CalendarClock size={18} />,
            screen: 'study-planner' as ScreenId,
          },
        ].map((card) => (
          <button
            key={card.label}
            type="button"
            className="folio-card folio-card-interactive"
            onClick={() => onNavigate(card.screen)}
            style={{
              padding: '16px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              textAlign: 'left',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '0.96rem', marginBottom: 4 }}>
                {card.icon}
                <span>{card.label}</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--app-ink-secondary)' }}>{card.sub}</div>
            </div>
            <ArrowRight size={16} style={{ flexShrink: 0, opacity: 0.72 }} />
          </button>
        ))}
      </div>

      {/* Units and progress */}
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            marginBottom: 12,
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <h2 className="serif-heading" style={{ fontSize: '1.38rem', margin: 0 }}>
            Units and progress
          </h2>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--app-ink-secondary)' }}>
            {revisedInSubject === 0
              ? `No revision recorded yet · ${totalSubjectTopicKeys} revision groups (${subject.topicCount} syllabus topics)`
              : `${revisedInSubject} of ${totalSubjectTopicKeys} revision groups (${subject.topicCount} syllabus topics)`}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {unitStats.map((uStat) => {
            const pct = uStat.unitTopicCount > 0 ? Math.round((uStat.revised / uStat.unitTopicCount) * 100) : 0;
            return (
              <button
                key={uStat.unit}
                type="button"
                className="folio-card folio-card-interactive"
                onClick={() => onNavigate('question-bank', { unit: uStat.unit })}
                style={{
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                  textAlign: 'left',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 220 }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: 8,
                      background: 'var(--badge-high-bg)',
                      color: 'var(--badge-high-ink)',
                    }}
                  >
                    {uStat.unit}
                  </span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.96rem', color: 'var(--app-ink)' }}>
                      {uStat.title}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--app-ink-secondary)', marginTop: 3, fontVariantNumeric: 'tabular-nums' }}>
                      {uStat.syllabusTopics} syllabus topics · {uStat.high} recurring HIGH · {uStat.totalQuestions} bank Qs ·{' '}
                      {uStat.revised === 0 ? 'Not started' : `${uStat.revised}/${uStat.unitTopicCount} revised`}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    role="progressbar"
                    aria-valuenow={pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${uStat.unit} revision progress`}
                    style={{ width: 96, height: 6, borderRadius: 999, background: 'var(--app-border-strong)', overflow: 'hidden' }}
                  >
                    <div
                      style={{
                        width: `${Math.min(100, pct)}%`,
                        height: '100%',
                        background: 'var(--action-primary)',
                        borderRadius: 999,
                      }}
                    />
                  </div>
                  <ArrowRight size={15} style={{ opacity: 0.72 }} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Past-paper coverage */}
      <div className="folio-card" style={{ padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <div>
            <h2 className="serif-heading" style={{ fontSize: '1.35rem', margin: 0 }}>
              Past-paper coverage
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--app-ink-secondary)' }}>
              Descriptive historical overlap across {subjectEstimate.paperCount} archived past paper(s) (60M SEE best-4-of-6 rule).
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(
              [
                { key: 'HIGH', label: `HIGH (${subject.tierCounts.HIGH})` },
                {
                  key: 'HIGH_MEDIUM',
                  label: `HIGH + MED (${subject.tierCounts.HIGH + subject.tierCounts.MEDIUM})`,
                },
                { key: 'ALL', label: `All syllabus (${subject.topicCount})` },
              ] as Array<{ key: Exclude<StudyPreset, 'CUSTOM'>; label: string }>
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                aria-pressed={preset === opt.key}
                onClick={() => setPreset(opt.key)}
                className={preset === opt.key ? 'folio-btn-primary' : 'folio-btn-secondary'}
                style={{ padding: '8px 12px', fontSize: '0.82rem' }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 14,
            marginBottom: 16,
          }}
        >
          <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--app-border-strong)', background: 'var(--accent-soft)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: 'var(--app-ink-secondary)', letterSpacing: '0.04em' }}>
              SYLLABUS TOPICS SELECTED
            </div>
            <div style={{ fontSize: '1.3rem', fontWeight: 700, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>
              {subjectEstimate.selectedTopicCount} / {subjectEstimate.totalTopicCount} topics
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--app-ink-secondary)', marginTop: 4 }}>
              {subjectEstimate.coverageBandLabel}
            </div>
          </div>

          <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--app-border)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: 'var(--app-ink-muted)', letterSpacing: '0.04em' }}>
              HISTORICAL BACKTEST RANGE
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>
              {subjectEstimate.minBacktest} – {subjectEstimate.maxBacktest} / 60{' '}
              <span style={{ fontSize: '0.86rem', fontWeight: 500, color: 'var(--app-ink-secondary)' }}>
                (avg {subjectEstimate.avgBacktest}M)
              </span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--app-ink-secondary)', marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>
              Part A avg: {subjectEstimate.saqAvgBacktest}/12 · Part B avg: {subjectEstimate.laqAvgBacktest}/48
            </div>
          </div>

          <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--app-border)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: 'var(--app-ink-muted)', letterSpacing: '0.04em' }}>
              INTERPRETATION
            </div>
            <p style={{ margin: '5px 0 0', fontSize: '0.84rem', color: 'var(--app-ink-secondary)', lineHeight: 1.5 }}>
              {subjectEstimate.coverageNote}
            </p>
          </div>
        </div>

        <details style={{ borderTop: '1px solid var(--app-border)', paddingTop: 12 }}>
          <summary
            style={{
              cursor: 'pointer',
              fontSize: '0.84rem',
              fontWeight: 600,
              color: 'var(--app-ink)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <ChevronDown size={15} />
            <span>How this is calculated</span>
          </summary>
          <div style={{ marginTop: 8, fontSize: '0.82rem', color: 'var(--app-ink-secondary)', lineHeight: 1.55 }}>
            <p style={{ margin: '0 0 6px' }}>{subjectEstimate.calculationNote}</p>
            <p style={{ margin: 0 }}>{subject.honestLimits.join(' · ')}</p>
          </div>
        </details>
      </div>
    </section>
  );
};
