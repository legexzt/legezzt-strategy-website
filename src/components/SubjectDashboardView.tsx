import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  FileText,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  type StudyPreset,
} from '../data/estimator';
import { getQuestionsForSubject } from '../data/subjectBankRegistry';
import { computeGenericSubjectEstimator } from '../data/subjectEstimator';
import { getDiagramsForSubject, getFormulasForSubject } from '../data/subjectFormulas';
import { SUBJECT_BY_CODE } from '../data/subjectsCatalog';
import type { UnitName } from '../types/befa';
import type { MlStudentState, OwnerConfig, ScreenId, SubjectCode } from '../types/app';
import { LordsHeaderMark } from './MarksCrest';
import { SubjectArtwork } from './SubjectArtwork';

interface Props {
  subjectCode: SubjectCode;
  mlState: MlStudentState;
  ownerConfig: OwnerConfig;
  onNavigate: (screen: ScreenId, opts?: { unit?: UnitName; kind?: 'SAQ' | 'LAQ' }) => void;
  onBackToSubjects: () => void;
}

export const SubjectDashboardView: React.FC<Props> = ({
  subjectCode,
  mlState,
  ownerConfig,
  onNavigate,
  onBackToSubjects,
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

  // Unit-wise counts & user mastery for the active subject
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
        totalTopics: u.topicCount,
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
      totalSubjectTopicKeys: uniqueAll.size || subject.topicCount,
    };
  }, [subject, subjectQuestions, mlState.revisedTopicIds]);

  const resumeUnit = mlState.lastActiveUnit || 'Unit II';

  // Phase 2 preview view for OS, AI, BDS, CN (never hides real JSON counts, keeps CN Screen 5 vibe)
  if (!subject.isFullyBuilt) {
    return (
      <section aria-labelledby="subject-dash-heading">
        <div
          className="folio-card"
          style={{
            padding: 24,
            background: 'var(--cover-card-bg)',
            color: '#f0ebe1',
            marginBottom: 20,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 20,
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
              <LordsHeaderMark />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.73rem',
                  padding: '3px 9px',
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.1)',
                  color: '#dce3ea',
                }}
              >
                {subject.examDate} · {subject.examTime}
              </span>
            </div>

            <h1
              id="subject-dash-heading"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.7rem, 3vw, 2.35rem)',
                fontWeight: 500,
                color: '#f7f3ea',
                margin: 0,
              }}
            >
              {subject.name}{' '}
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  padding: '3px 9px',
                  borderRadius: 8,
                  border: '1px solid rgba(110,247,189,0.3)',
                  color: '#8cf4c2',
                  verticalAlign: 'middle',
                }}
              >
                {subject.code}
              </span>
            </h1>

            <p style={{ margin: '10px 0 16px', color: 'rgba(240,235,225,0.78)', fontSize: '0.92rem' }}>
              {subject.papersUsed} papers · {subject.questionsExtracted} extracted questions ·{' '}
              {subject.topicCount} ranked topics (HIGH {subject.tierCounts.HIGH} / MEDIUM{' '}
              {subject.tierCounts.MEDIUM} / LOW {subject.tierCounts.LOW}).
            </p>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="folio-btn-primary"
                onClick={onBackToSubjects}
              >
                Back to All Subjects
              </button>
              <button
                type="button"
                className="folio-btn-secondary"
                onClick={() => onNavigate('proof-library')}
                style={{ background: 'rgba(255,255,255,0.08)', color: '#f3eee3', borderColor: 'rgba(255,255,255,0.16)' }}
              >
                View Subject Data Summary
              </button>
            </div>
          </div>

          <div style={{ height: 170, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <SubjectArtwork code={subject.code} />
          </div>
        </div>

        {/* Units I-V real JSON breakdown */}
        <h2 className="serif-heading" style={{ fontSize: '1.35rem', marginBottom: 12 }}>
          Units ({subject.unitCount} Units from {subject.code}_analysis.json)
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
          {subject.units.map((u) => (
            <div
              key={u.unit}
              className="folio-card"
              style={{
                padding: '13px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: 8,
                    background: 'var(--accent-soft)',
                    color: 'var(--app-ink)',
                  }}
                >
                  {u.unit}
                </span>
                <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{u.title}</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--app-ink-secondary)', fontFamily: 'var(--font-mono)' }}>
                {u.topicCount} topics · {u.highCount} HIGH
              </div>
            </div>
          ))}
        </div>

        {/* Top 5 HIGH Predictions directly from summary.json */}
        <h2 className="serif-heading" style={{ fontSize: '1.35rem', marginBottom: 12 }}>
          Top 5 Predicted Priorities ({subject.code})
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
          {subject.top5High.map((item, idx) => (
            <div key={`${item.topic}-${idx}`} className="folio-card" style={{ padding: '14px 18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 700, color: 'var(--badge-high-ink)', background: 'var(--badge-high-bg)', padding: '2px 8px', borderRadius: 6 }}>
                  {item.unit} · {item.tier} {item.marks ? `· ${item.marks}M` : ''}
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--app-ink-muted)' }}>{item.evidence}</span>
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.96rem', marginBottom: 4 }}>{item.topic}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--app-ink-secondary)' }}>{item.question}</div>
            </div>
          ))}
        </div>

        <div className="folio-card" style={{ padding: '14px 18px', fontSize: '0.84rem', color: 'var(--app-ink-secondary)' }}>
          <strong>Phase 2 Build Queue:</strong> Full SAQ/LAQ exam answers, formula SVGs, diagrams, and memory tricks for{' '}
          <strong>{subject.code}</strong> build immediately after the Section 10 BEFA review gate approval.{' '}
          {subject.honestLimits[0]}
        </div>
      </section>
    );
  }

  // BEFA Full Dashboard (Screen 4)
  return (
    <section aria-labelledby="befa-dash-heading">
      {/* Hero Banner */}
      <div
        className="folio-card"
        style={{
          padding: 24,
          marginBottom: 20,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 24,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            borderRadius: 14,
            overflow: 'hidden',
            background: '#141715',
            padding: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 170,
            position: 'relative',
          }}
        >
          <div style={{ width: '100%', maxWidth: 260, height: 155 }}>
            <SubjectArtwork code={subject.code} customBefaUrl={ownerConfig.customBefaCoverUrl} />
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
            <LordsHeaderMark />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                padding: '3px 9px',
                borderRadius: 999,
                background: 'var(--badge-high-bg)',
                color: 'var(--badge-high-ink)',
                fontWeight: 700,
              }}
            >
              {subject.examDate} · {subject.examTime}
            </span>
          </div>

          <h1
            id="befa-dash-heading"
            className="serif-heading"
            style={{ fontSize: 'clamp(1.65rem, 3vw, 2.35rem)', margin: 0 }}
          >
            {subject.name}
          </h1>
          <p style={{ margin: '8px 0 16px', color: 'var(--app-ink-secondary)', fontSize: '0.92rem', lineHeight: 1.5 }}>
            {subject.unitCount} Units · {subject.topicCount} Topics ({subject.tierCounts.HIGH} HIGH ·{' '}
            {subject.tierCounts.MEDIUM} MEDIUM · {subject.tierCounts.LOW} LOW) · {subjectQuestions.length} total bank &amp; paper questions.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="folio-btn-primary"
              onClick={() => onNavigate('question-bank', { unit: resumeUnit })}
            >
              <Play size={16} />
              Resume {resumeUnit}
            </button>
            <button
              type="button"
              className="folio-btn-secondary"
              onClick={() => onNavigate('my-preparation')}
            >
              <Award size={16} />
              Preparation &amp; Rank
            </button>
          </div>
        </div>
      </div>

      {/* 4 Study Section Quick-Action Cards (matching PDF p4) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: 12,
          marginBottom: 22,
        }}
      >
        {[
          {
            label: 'Important Questions',
            sub: `${subject.unitCount} Units · ${subjectQuestions.length} Qs (HIGH first)`,
            icon: <BookOpen size={18} />,
            screen: 'question-bank' as ScreenId,
          },
          {
            label: 'Model Papers',
            sub: `${subject.papersUsed} extracted past paper(s)`,
            icon: <FileText size={18} />,
            screen: 'model-papers' as ScreenId,
          },
          {
            label: 'Revision Desk',
            sub: `Keywords · Keynotes · ${formulaCount} Formulas · ${diagramCount} Diagrams`,
            icon: <Sparkles size={18} />,
            screen: 'revision-desk' as ScreenId,
          },
          {
            label: 'Study Plan',
            sub: '30m / 1h / 2h smart revision',
            icon: <CalendarClock size={18} />,
            screen: 'study-planner' as ScreenId,
          },
        ].map((card) => (
          <button
            key={card.label}
            type="button"
            className="folio-card"
            onClick={() => onNavigate(card.screen)}
            style={{
              padding: '15px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              textAlign: 'left',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '0.94rem', marginBottom: 4 }}>
                {card.icon}
                <span>{card.label}</span>
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--app-ink-secondary)' }}>{card.sub}</div>
            </div>
            <ArrowRight size={16} style={{ flexShrink: 0, opacity: 0.65 }} />
          </button>
        ))}
      </div>

      {/* Units I-V Overview */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
          <h2 className="serif-heading" style={{ fontSize: '1.38rem', margin: 0 }}>
            Units ({subject.unitCount} Units · Syllabus &amp; Mastery)
          </h2>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--app-ink-muted)' }}>
            {revisedInSubject} / {totalSubjectTopicKeys} topics revised
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {unitStats.map((uStat) => {
            const pct = uStat.unitTopicCount > 0 ? Math.round((uStat.revised / uStat.unitTopicCount) * 100) : 0;
            return (
              <button
                key={uStat.unit}
                type="button"
                className="folio-card"
                onClick={() => onNavigate('question-bank', { unit: uStat.unit })}
                style={{
                  padding: '13px 16px',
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
                    <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>
                      {uStat.title}
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--app-ink-secondary)', marginTop: 2 }}>
                      {uStat.totalQuestions} questions · {uStat.high} HIGH topics · {uStat.revised} revised
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 96, height: 6, borderRadius: 999, background: 'var(--app-border)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${Math.min(100, pct)}%`,
                        height: '100%',
                        background: 'var(--action-primary)',
                        borderRadius: 999,
                      }}
                    />
                  </div>
                  <ArrowRight size={15} style={{ opacity: 0.65 }} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Rank & Confirmed Marks Estimator */}
      <div className="folio-card" style={{ padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
          <div>
            <h2 className="serif-heading" style={{ fontSize: '1.35rem', margin: 0 }}>
              {subject.code} Rank &amp; Confirmed Marks Estimator
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--app-ink-secondary)' }}>
              Computed by backtesting against {subject.papersUsed} extracted past paper(s) (Part A SAQ + Part B LAQ = 60M).
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(
              [
                { key: 'HIGH', label: `HIGH Only (${subject.tierCounts.HIGH})` },
                {
                  key: 'HIGH_MEDIUM',
                  label: `HIGH + MED (${subject.tierCounts.HIGH + subject.tierCounts.MEDIUM})`,
                },
                { key: 'ALL', label: `All Topics (${subject.topicCount})` },
              ] as Array<{ key: Exclude<StudyPreset, 'CUSTOM'>; label: string }>
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setPreset(opt.key)}
                className={preset === opt.key ? 'folio-btn-primary' : 'folio-btn-secondary'}
                style={{ padding: '7px 12px', fontSize: '0.82rem' }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 14,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              padding: 16,
              borderRadius: 12,
              border: '1px solid var(--app-border-strong)',
              background: 'var(--accent-soft)',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 14,
                background: 'var(--action-primary)',
                color: 'var(--action-primary-ink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-serif)',
                fontSize: '1.85rem',
                fontWeight: 600,
              }}
            >
              {subjectEstimate.rank}
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', opacity: 0.8 }}>
                CONFIRMED ESTIMATE
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>
                {subjectEstimate.confirmedMarks} / 60 Marks
              </div>
              <div style={{ fontSize: '0.79rem', color: 'var(--app-ink-secondary)' }}>
                {subjectEstimate.rankTitle}
              </div>
            </div>
          </div>

          <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--app-border)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--app-ink-muted)' }}>
              PAST PAPER BACKTEST RANGE
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 4 }}>
              {subjectEstimate.minBacktest} – {subjectEstimate.maxBacktest} / 60{' '}
              <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--app-ink-secondary)' }}>
                (avg {subjectEstimate.avgBacktest})
              </span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--app-ink-secondary)', marginTop: 4 }}>
              Part A avg: {subjectEstimate.saqAvgBacktest}/12 · Part B avg: {subjectEstimate.laqAvgBacktest}/48
            </div>
          </div>

          <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--app-border)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--app-ink-muted)' }}>
              STRATEGIC VERDICT
            </div>
            <p style={{ margin: '5px 0 0', fontSize: '0.83rem', color: 'var(--app-ink-secondary)', lineHeight: 1.45 }}>
              {subjectEstimate.rankVerdict}
            </p>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: '0.78rem',
            color: 'var(--app-ink-muted)',
            borderTop: '1px solid var(--app-border)',
            paddingTop: 12,
          }}
        >
          <CheckCircle2 size={14} />
          <span>{subject.honestLimits.join(' · ')}</span>
        </div>
      </div>
    </section>
  );
};
