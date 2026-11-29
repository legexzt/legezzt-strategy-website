import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Layers, Sparkles, User } from 'lucide-react';
import aiJson from '@data/AI_analysis.json';
import bdsJson from '@data/BDS_analysis.json';
import befaJson from '@data/BEFA_analysis.json';
import cnJson from '@data/CN_analysis.json';
import osJson from '@data/OS_analysis.json';
import { PROOF_PDF_CATALOG } from '../data/proofCatalog';
import { normalizeProfileName } from '../data/profileStore';
import { getSabseImportantDeck } from '../data/sabseImportant';
import { SUBJECTS_CATALOG } from '../data/subjectsCatalog';

interface OnboardingPresentationProps {
  initialName: string;
  reducedMotion: boolean;
  onSubmitProfile: (enteredName: string) => void;
}

interface RawPaperStub {
  year?: number;
  status?: string;
}

interface RawAnalysisStub {
  papers?: RawPaperStub[];
  blocked?: unknown[];
}

interface SlideDescriptor {
  id: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
}

const SLIDES: SlideDescriptor[] = [
  {
    id: 'archive-overview',
    eyebrow: 'B.E. Semester V · LR24 · Dec 2026',
    headline: 'Exam prep built strictly from verified past papers.',
    subtitle:
      'Every topic priority, bank question, and answer structure traces back to real Lords Institute archives and official faculty banks.',
  },
  {
    id: 'subjects-coverage',
    eyebrow: 'Full Syllabus · Original PDFs',
    headline: 'Five subjects, full faculty banks, and original source proofs.',
    subtitle:
      'Switch smoothly across BEFA, OS, AI, BDS, and CN with mapped question banks and readable reference PDFs.',
  },
  {
    id: 'honest-evidence',
    eyebrow: 'Sabse Important · Verified Frequency',
    headline: 'High-repeat questions first — backed strictly by history.',
    subtitle:
      'Each subject opens with its highest-frequency topics and exact paper counts by year, stated as descriptive evidence only.',
  },
  {
    id: 'study-tools',
    eyebrow: 'Built for Revision · Offline First',
    headline: 'SAQ & LAQ answers, formulas, and three calm themes.',
    subtitle:
      'Filter by Unit or Tier, jump to concise 6M or exhaustive 12M answers, and track revision progress locally on your device.',
  },
  {
    id: 'profile-setup',
    eyebrow: 'One-Time Setup · Saved Locally',
    headline: 'Enter your name once — stay ready on every visit.',
    subtitle:
      'Your display name stays in this browser only, with Disconnect or Remove profile controls waiting whenever you need them.',
  },
];

export const OnboardingPresentation: React.FC<OnboardingPresentationProps> = ({
  initialName,
  reducedMotion,
  onSubmitProfile,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [draftName, setDraftName] = useState(initialName);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const programmaticTargetRef = useRef<number | null>(null);
  const programmaticTimerRef = useRef<number | null>(null);

  const stats = useMemo(() => {
    const rawAnalyses: RawAnalysisStub[] = [
      befaJson as RawAnalysisStub,
      osJson as RawAnalysisStub,
      aiJson as RawAnalysisStub,
      bdsJson as RawAnalysisStub,
      cnJson as RawAnalysisStub,
    ];

    let extractedPaperCount = 0;
    let blockedScanCount = 0;
    const yearSet = new Set<number>();

    for (const analysis of rawAnalyses) {
      for (const paper of analysis.papers ?? []) {
        const isBlockedPaper = /blocked/i.test(paper.status ?? '');
        if (!isBlockedPaper) {
          extractedPaperCount += 1;
        }
        if (typeof paper.year === 'number' && Number.isFinite(paper.year)) {
          yearSet.add(paper.year);
        }
      }
      blockedScanCount += Array.isArray(analysis.blocked) ? analysis.blocked.length : 0;
    }

    const years = Array.from(yearSet).sort((a, b) => a - b);
    const totalBankQuestions = SUBJECTS_CATALOG.reduce((sum, s) => sum + s.bankQuestionCount, 0);
    const totalTopics = SUBJECTS_CATALOG.reduce((sum, s) => sum + s.topicCount, 0);
    const totalHighTopics = SUBJECTS_CATALOG.reduce((sum, s) => sum + s.tierCounts.HIGH, 0);

    const befaDeck = getSabseImportantDeck('BEFA');
    const osDeck = getSabseImportantDeck('OS');

    return {
      subjectCount: SUBJECTS_CATALOG.length,
      years,
      yearCount: years.length,
      yearSpan: years.length > 0 ? `${years[0]}–${years[years.length - 1]}` : '2023–2025',
      extractedPaperCount,
      blockedScanCount,
      totalBankQuestions,
      totalTopics,
      totalHighTopics,
      proofPdfCount: PROOF_PDF_CATALOG.length,
      sampleEvidence: [
        ...befaDeck.top5.slice(0, 2),
        ...osDeck.top5.slice(0, 1),
      ],
    };
  }, []);

  useEffect(() => {
    return () => {
      if (programmaticTimerRef.current !== null) {
        window.clearTimeout(programmaticTimerRef.current);
      }
    };
  }, []);

  const clearProgrammaticLock = () => {
    programmaticTargetRef.current = null;
    if (programmaticTimerRef.current !== null) {
      window.clearTimeout(programmaticTimerRef.current);
      programmaticTimerRef.current = null;
    }
  };

  const goToSlide = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, targetIndex));
    setActiveSlide(clamped);

    const track = trackRef.current;
    if (track) {
      const slideWidth = track.clientWidth || track.getBoundingClientRect().width;
      clearProgrammaticLock();
      programmaticTargetRef.current = clamped;
      programmaticTimerRef.current = window.setTimeout(() => {
        programmaticTargetRef.current = null;
        programmaticTimerRef.current = null;
      }, reducedMotion ? 80 : 480);

      if (slideWidth > 0) {
        track.scrollTo({
          left: slideWidth * clamped,
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      } else {
        slideRefs.current[clamped]?.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          inline: 'start',
          block: 'nearest',
        });
      }
    }

    if (clamped === SLIDES.length - 1) {
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, reducedMotion ? 20 : 220);
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const width = track.clientWidth;
    if (width <= 0) return;

    const snapped = Math.max(0, Math.min(SLIDES.length - 1, Math.round(track.scrollLeft / width)));
    const lockedTarget = programmaticTargetRef.current;
    if (lockedTarget !== null) {
      if (Math.abs(track.scrollLeft - lockedTarget * width) <= 4) {
        clearProgrammaticLock();
      }
      return;
    }
    if (snapped !== activeSlide) {
      setActiveSlide(snapped);
    }
  };

  const handleRegionKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const targetTag = (e.target as HTMLElement)?.tagName;
    if (targetTag === 'INPUT' || targetTag === 'TEXTAREA') return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(activeSlide + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(activeSlide - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitProfile(normalizeProfileName(draftName));
  };

  const isFirst = activeSlide === 0;
  const isLast = activeSlide === SLIDES.length - 1;
  const zEmblemUrl = `${import.meta.env.BASE_URL}assets/hero-z-cutout.webp`;

  return (
    <div className="entrance-stage onboarding-stage">
      <div className="entrance-rear-light" aria-hidden="true" />
      <main
        className="onboarding-frame"
        role="region"
        aria-roledescription="carousel"
        aria-label="Legezt Strategy introduction"
        onKeyDown={handleRegionKeyDown}
      >
        <div className="onboarding-topbar">
          <div className="onboarding-brand-pill">
            <img
              src={`${import.meta.env.BASE_URL}assets/hero-z-thumb.webp`}
              alt=""
              aria-hidden="true"
              className="onboarding-brand-thumb"
            />
            <span>LEGEZT STRATEGY</span>
          </div>

          <div className="onboarding-step-counter" aria-live="polite" aria-atomic="true">
            Slide {activeSlide + 1} of {SLIDES.length}
          </div>
        </div>

        <div
          ref={trackRef}
          className="onboarding-track"
          onScroll={handleTrackScroll}
          onPointerDown={clearProgrammaticLock}
          onTouchStart={clearProgrammaticLock}
          onWheel={clearProgrammaticLock}
        >
          {/* Slide 1: Real archive scope */}
          <section
            ref={(el) => {
              slideRefs.current[0] = el;
            }}
            className="onboarding-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide 1 of ${SLIDES.length}`}
          >
            <div className="onboarding-slide-hero-z">
              <img
                src={zEmblemUrl}
                alt="Legezt folded metallic Z emblem"
                className="onboarding-z-img"
              />
            </div>
            <div className="onboarding-eyebrow">{SLIDES[0].eyebrow}</div>
            <h1 className="onboarding-headline">{SLIDES[0].headline}</h1>
            <p className="onboarding-subtitle">{SLIDES[0].subtitle}</p>

            <div className="onboarding-stat-grid" aria-label="Verified archive totals">
              <div className="onboarding-stat-card">
                <div className="onboarding-stat-value">{stats.yearCount} Years</div>
                <div className="onboarding-stat-label">{stats.years.join(', ')}</div>
              </div>
              <div className="onboarding-stat-card">
                <div className="onboarding-stat-value">{stats.extractedPaperCount} Papers</div>
                <div className="onboarding-stat-label">
                  text-extracted ({stats.blockedScanCount} scans excluded)
                </div>
              </div>
              <div className="onboarding-stat-card">
                <div className="onboarding-stat-value">{stats.subjectCount} Subjects</div>
                <div className="onboarding-stat-label">BEFA · OS · AI · BDS · CN</div>
              </div>
              <div className="onboarding-stat-card">
                <div className="onboarding-stat-value">
                  {stats.totalBankQuestions.toLocaleString('en-US')} Questions
                </div>
                <div className="onboarding-stat-label">{stats.proofPdfCount} source proof PDFs</div>
              </div>
            </div>
          </section>

          {/* Slide 2: Subject breakdown & 14 proof PDFs */}
          <section
            ref={(el) => {
              slideRefs.current[1] = el;
            }}
            className="onboarding-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide 2 of ${SLIDES.length}`}
          >
            <div className="onboarding-eyebrow">{SLIDES[1].eyebrow}</div>
            <h2 className="onboarding-headline">{SLIDES[1].headline}</h2>
            <p className="onboarding-subtitle">{SLIDES[1].subtitle}</p>

            <div className="onboarding-subject-grid">
              {SUBJECTS_CATALOG.map((subj) => (
                <div key={subj.code} className="onboarding-subject-chip">
                  <div className="onboarding-subject-head">
                    <span className="onboarding-subject-code">{subj.code}</span>
                    <span className="onboarding-subject-date">{subj.examDate}</span>
                  </div>
                  <div className="onboarding-subject-name">{subj.name}</div>
                  <div className="onboarding-subject-meta">
                    {subj.bankQuestionCount} bank Qs · {subj.topicCount} topics ·{' '}
                    {subj.tierCounts.HIGH} HIGH
                  </div>
                </div>
              ))}
              <div className="onboarding-subject-chip onboarding-subject-chip--proof">
                <div className="onboarding-subject-head">
                  <span className="onboarding-subject-code">PROOFS</span>
                  <FileText size={15} aria-hidden="true" />
                </div>
                <div className="onboarding-subject-name">{stats.proofPdfCount} Original PDFs</div>
                <div className="onboarding-subject-meta">
                  Model papers, faculty banks &amp; solved references
                </div>
              </div>
            </div>
          </section>

          {/* Slide 3: Honest repeat evidence */}
          <section
            ref={(el) => {
              slideRefs.current[2] = el;
            }}
            className="onboarding-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide 3 of ${SLIDES.length}`}
          >
            <div className="onboarding-eyebrow">{SLIDES[2].eyebrow}</div>
            <h2 className="onboarding-headline">{SLIDES[2].headline}</h2>
            <p className="onboarding-subtitle">{SLIDES[2].subtitle}</p>

            <div className="onboarding-evidence-list">
              {stats.sampleEvidence.map((item) => (
                <div key={item.id} className="onboarding-evidence-card">
                  <div className="onboarding-evidence-top">
                    <span className="onboarding-evidence-tag">
                      {item.subject} · Top {item.rank ?? 'HIGH'}
                    </span>
                    <span className="onboarding-evidence-marks">{item.marksLabel}</span>
                  </div>
                  <div className="onboarding-evidence-question">{item.question}</div>
                  <div className="onboarding-evidence-proof">{item.evidenceLabel}</div>
                </div>
              ))}
            </div>
            <p className="onboarding-honest-note">
              {stats.totalHighTopics} HIGH-tier topics across {stats.totalTopics} total mapped topics.
              Historical repeat patterns only — past frequency never predicts with certainty.
            </p>
          </section>

          {/* Slide 4: Answer modes & tools */}
          <section
            ref={(el) => {
              slideRefs.current[3] = el;
            }}
            className="onboarding-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide 4 of ${SLIDES.length}`}
          >
            <div className="onboarding-eyebrow">{SLIDES[3].eyebrow}</div>
            <h2 className="onboarding-headline">{SLIDES[3].headline}</h2>
            <p className="onboarding-subtitle">{SLIDES[3].subtitle}</p>

            <div className="onboarding-feature-grid">
              <div className="onboarding-feature-card">
                <Sparkles size={18} aria-hidden="true" />
                <div>
                  <div className="onboarding-feature-title">Two Answer Depths</div>
                  <div className="onboarding-feature-desc">
                    Concise 2–6M recall cards and full 12M structured exam answers with diagrams.
                  </div>
                </div>
              </div>
              <div className="onboarding-feature-card">
                <Layers size={18} aria-hidden="true" />
                <div>
                  <div className="onboarding-feature-title">Sabse Important First</div>
                  <div className="onboarding-feature-desc">
                    Top-5 &amp; HIGH-tier decks sit right at the top of every subject dashboard and bank.
                  </div>
                </div>
              </div>
              <div className="onboarding-feature-card">
                <CheckCircle2 size={18} aria-hidden="true" />
                <div>
                  <div className="onboarding-feature-title">Local Study Memory</div>
                  <div className="onboarding-feature-desc">
                    Bookmarks, mastery status, theme, and profile stay on this device across visits.
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Slide 5: Optional Name Entry + Submit */}
          <section
            ref={(el) => {
              slideRefs.current[4] = el;
            }}
            className="onboarding-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide 5 of ${SLIDES.length}`}
          >
            <div className="onboarding-eyebrow">{SLIDES[4].eyebrow}</div>
            <h2 className="onboarding-headline">{SLIDES[4].headline}</h2>
            <p className="onboarding-subtitle">{SLIDES[4].subtitle}</p>

            <form className="onboarding-profile-form" onSubmit={handleSubmit}>
              <label htmlFor="onboarding-name-input" className="onboarding-form-label">
                <User size={15} aria-hidden="true" />
                <span>What should we call you?</span>
                <span className="onboarding-optional-badge">Optional</span>
              </label>

              <input
                ref={nameInputRef}
                id="onboarding-name-input"
                type="text"
                className="onboarding-name-input"
                placeholder="Enter your first name (or leave blank for Guest)"
                maxLength={48}
                autoComplete="given-name"
                tabIndex={isLast ? 0 : -1}
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
              />

              <p className="onboarding-form-hint">
                Saved only on this browser — no password, email, or account needed. Next visit opens
                straight into your planner.
              </p>

              <button
                type="submit"
                className="folio-btn-primary onboarding-submit-btn"
                tabIndex={isLast ? 0 : -1}
              >
                <span>Submit &amp; explore subjects</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </form>
          </section>
        </div>

        <footer className="onboarding-controls" aria-label="Onboarding navigation">
          <div className="onboarding-dots" role="tablist" aria-label="Slides">
            {SLIDES.map((s, idx) => {
              const current = idx === activeSlide;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={current}
                  aria-label={`Go to slide ${idx + 1} of ${SLIDES.length}: ${s.headline}`}
                  className={`onboarding-dot${current ? ' is-active' : ''}`}
                  onClick={() => goToSlide(idx)}
                />
              );
            })}
          </div>

          <div className="onboarding-nav-buttons">
            <button
              type="button"
              className="onboarding-nav-btn onboarding-nav-btn--secondary"
              disabled={isFirst}
              onClick={() => goToSlide(activeSlide - 1)}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Previous</span>
            </button>

            {!isLast && (
              <button
                type="button"
                className="folio-btn-primary onboarding-nav-btn--primary"
                onClick={() => goToSlide(activeSlide + 1)}
              >
                <span>Next</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </footer>
      </main>
    </div>
  );
};
