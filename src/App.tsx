import React, { useEffect, useState } from 'react';
import { getProofPdfsForSubject } from './data/proofCatalog';
import { getQuestionsForSubject } from './data/subjectBankRegistry';
import { SUBJECT_BY_CODE } from './data/subjectsCatalog';
import {
  DEFAULT_OWNER_CONFIG,
  appendMlEvent,
  loadMlStudentState,
  loadOwnerPublishedConfig,
  loadReducedMotionPreference,
  loadStudentTheme,
  saveMlStudentState,
  saveOwnerPublishedConfig,
  saveReducedMotionPreference,
  saveStudentTheme,
  updateLastUnit,
  updatePreferredModes,
  updateTargetGrade,
} from './data/mlEngine';
import type { QuestionKind, RankLetter, UnitName } from './types/befa';
import type {
  AnswerDifficulty,
  AnswerLength,
  MlStudentState,
  OwnerConfig,
  ScreenId,
  SubjectCode,
  ThemeName,
} from './types/app';
import type { UnifiedQuestionItem } from './types/subjectBank';
import { AppShell } from './components/AppShell';
import { EntranceView } from './components/EntranceView';
import { ExamAnswerView } from './components/ExamAnswerView';
import { ModelPapersView } from './components/ModelPapersView';
import { MyPreparationView } from './components/MyPreparationView';
import { PaperReaderView } from './components/PaperReaderView';
import { ProofLibraryView } from './components/ProofLibraryView';
import { QuestionBankView } from './components/QuestionBankView';
import { ReferenceCardView, type ReferenceCardPayload } from './components/ReferenceCardView';
import { RevisionDeskView } from './components/RevisionDeskView';
import { SettingsView } from './components/SettingsView';
import { StudyPlannerView } from './components/StudyPlannerView';
import { SubjectCoversView } from './components/SubjectCoversView';
import { SubjectDashboardView } from './components/SubjectDashboardView';

export const App: React.FC = () => {
  const [publishedOwnerConfig, setPublishedOwnerConfig] = useState<OwnerConfig>(() =>
    loadOwnerPublishedConfig()
  );
  const [previewOwnerConfig, setPreviewOwnerConfig] = useState<OwnerConfig | null>(null);
  const activeOwnerConfig = previewOwnerConfig ?? publishedOwnerConfig;

  const [theme, setTheme] = useState<ThemeName>(() =>
    loadStudentTheme(publishedOwnerConfig.defaultTheme)
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    loadReducedMotionPreference()
  );

  const [mlState, setMlState] = useState<MlStudentState>(() => loadMlStudentState());
  const [screen, setScreen] = useState<ScreenId>('entrance');
  const [activeSubject, setActiveSubject] = useState<SubjectCode>('BEFA');
  const [selectedUnit, setSelectedUnit] = useState<UnitName>(mlState.lastActiveUnit || 'Unit II');
  const [selectedKind, setSelectedKind] = useState<QuestionKind>('LAQ');
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);
  const [answerItem, setAnswerItem] = useState<UnifiedQuestionItem | null>(null);
  const [returnScreen, setReturnScreen] = useState<ScreenId>('question-bank');
  const [savedScrollY, setSavedScrollY] = useState<number>(0);

  const [refCards, setRefCards] = useState<ReferenceCardPayload[]>([]);
  const [refIndex, setRefIndex] = useState<number>(0);
  const [proofPaperId, setProofPaperId] = useState<string>('befa-mp-1');

  // Apply active theme + reduced motion attributes to <html> for seamless CSS tokens
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-reduced-motion', String(reducedMotion));
    root.style.setProperty('--owner-accent', activeOwnerConfig.accentColor);
    root.style.setProperty('--rear-light-strength', String(activeOwnerConfig.rearLightStrength / 100));
  }, [theme, reducedMotion, activeOwnerConfig]);

  // Persist ML state changes cleanly
  useEffect(() => {
    saveMlStudentState(mlState);
  }, [mlState]);

  const handleEntranceComplete = (enteredName: string) => {
    setMlState((prev) =>
      appendMlEvent(
        {
          ...prev,
          studentName: enteredName,
          visitCount: prev.visitCount + 1,
        },
        {
          type: 'visit',
          subject: activeSubject,
          detail: enteredName,
        }
      )
    );
    setScreen('subjects');
    window.scrollTo(0, 0);
  };

  const handleSelectSubject = (code: SubjectCode) => {
    setActiveSubject(code);
    setActiveQuestionId(null);
    setAnswerItem(null);
    setSelectedUnit('Unit I');
    setMlState((prev) => updateLastUnit(prev, 'Unit I'));
    const docs = getProofPdfsForSubject(code);
    if (docs[0]) setProofPaperId(docs[0].id);
    setScreen('dashboard');
    window.scrollTo(0, 0);
  };

  const handleNavigate = (
    nextScreen: ScreenId,
    opts?: { unit?: UnitName; kind?: QuestionKind }
  ) => {
    if (opts?.unit) {
      setSelectedUnit(opts.unit);
      setMlState((prev) => updateLastUnit(prev, opts.unit!));
    }
    if (opts?.kind) {
      setSelectedKind(opts.kind);
    }
    const isBuilt = SUBJECT_BY_CODE.get(activeSubject)?.isFullyBuilt ?? false;
    const studyScreens: ScreenId[] = [
      'question-bank',
      'model-papers',
      'revision-desk',
      'study-planner',
      'my-preparation',
    ];
    if (!isBuilt && studyScreens.includes(nextScreen)) {
      setScreen('dashboard');
      window.scrollTo(0, 0);
      return;
    }
    setScreen(nextScreen);
    window.scrollTo(0, 0);
  };

  const handleInspectQuestion = (item: UnifiedQuestionItem) => {
    setActiveQuestionId(item.id);
    setMlState((prev) => {
      const nextCount = (prev.topicOpenCounts[item.topicId] ?? 0) + 1;
      return appendMlEvent(
        {
          ...prev,
          topicOpenCounts: { ...prev.topicOpenCounts, [item.topicId]: nextCount },
        },
        {
          type: 'topic_open',
          subject: item.subject,
          topicId: item.topicId,
        }
      );
    });
  };

  const handleViewAnswer = (item: UnifiedQuestionItem, origin: ScreenId) => {
    setSavedScrollY(window.scrollY);
    setReturnScreen(origin);
    setAnswerItem(item);
    setActiveQuestionId(item.id);
    setSelectedUnit(item.unit);
    setSelectedKind(item.kind);
    setMlState((prev) => {
      const nextViews = (prev.answerViewCounts[item.topicId] ?? 0) + 1;
      return appendMlEvent(
        {
          ...prev,
          lastActiveUnit: item.unit,
          answerViewCounts: { ...prev.answerViewCounts, [item.topicId]: nextViews },
        },
        {
          type: 'answer_view',
          subject: item.subject,
          topicId: item.topicId,
        }
      );
    });
    setScreen('answer');
    window.scrollTo(0, 0);
  };

  // Preserve exact scroll position when returning from Exam Answer back to Question Bank / Model Papers
  const handleBackFromAnswer = () => {
    setScreen(returnScreen);
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        window.scrollTo(0, savedScrollY);
      }, 20);
    });
  };

  const handleChangeModes = (diff: AnswerDifficulty, len: AnswerLength) => {
    setMlState((prev) => updatePreferredModes(prev, diff, len, activeSubject));
  };

  const handleToggleRevised = (topicId: string) => {
    setMlState((prev) => {
      const exists = prev.revisedTopicIds.includes(topicId);
      const nextList = exists
        ? prev.revisedTopicIds.filter((id) => id !== topicId)
        : [...prev.revisedTopicIds, topicId];
      return appendMlEvent(
        { ...prev, revisedTopicIds: nextList },
        { type: 'mark_revised', subject: activeSubject, topicId, detail: exists ? 'unmarked' : 'revised' }
      );
    });
  };

  const handleToggleBookmark = (topicId: string) => {
    setMlState((prev) => {
      const exists = prev.bookmarkedTopicIds.includes(topicId);
      const nextList = exists
        ? prev.bookmarkedTopicIds.filter((id) => id !== topicId)
        : [...prev.bookmarkedTopicIds, topicId];
      return { ...prev, bookmarkedTopicIds: nextList };
    });
  };

  const handleSelectTheme = (nextTheme: ThemeName) => {
    setTheme(nextTheme);
    saveStudentTheme(nextTheme);
  };

  const handleToggleReducedMotion = (val: boolean) => {
    setReducedMotion(val);
    saveReducedMotionPreference(val);
  };

  // Top edge MUST remain completely empty during entrance & name entry (Visual Brief §3)
  if (screen === 'entrance') {
    return (
      <div className="app-root">
        <EntranceView
          initialName={mlState.studentName}
          reducedMotion={reducedMotion}
          ownerConfig={activeOwnerConfig}
          onComplete={handleEntranceComplete}
        />
      </div>
    );
  }

  const buildBreadcrumbs = (): Array<{ label: string; screen?: ScreenId }> => {
    const base: Array<{ label: string; screen?: ScreenId }> = [
      { label: 'Subjects', screen: 'subjects' },
    ];
    if (screen === 'subjects') return [{ label: 'Your subjects' }];
    if (screen === 'settings') return [...base, { label: 'Settings' }];
    if (screen === 'proof-library') return [...base, { label: 'Proof Library' }];
    if (screen === 'paper-reader') {
      return [
        ...base,
        { label: 'Proof Library', screen: 'proof-library' },
        { label: `Paper ${proofPaperId}` },
      ];
    }
    base.push({ label: activeSubject, screen: 'dashboard' });
    if (screen === 'dashboard') return base;
    if (screen === 'question-bank') return [...base, { label: `${selectedUnit} · ${selectedKind}` }];
    if (screen === 'model-papers') return [...base, { label: 'Model & Past Papers' }];
    if (screen === 'answer' && answerItem) {
      return [
        ...base,
        { label: answerItem.unit, screen: returnScreen },
        { label: answerItem.topicName },
      ];
    }
    if (screen === 'revision-desk') return [...base, { label: 'Revision Desk' }];
    if (screen === 'reference-card') {
      return [...base, { label: 'Revision Desk', screen: 'revision-desk' }, { label: 'Reference Card' }];
    }
    if (screen === 'study-planner') return [...base, { label: 'Study Plan' }];
    if (screen === 'my-preparation') return [...base, { label: 'My Preparation' }];
    return base;
  };

  return (
    <div className="app-root">
      <AppShell
        activeScreen={screen}
        activeSubject={activeSubject}
        studentName={mlState.studentName}
        ownerConfig={activeOwnerConfig}
        breadcrumbs={buildBreadcrumbs()}
        onNavigate={(s) => handleNavigate(s)}
      >
        {screen === 'subjects' && (
          <SubjectCoversView
            studentName={mlState.studentName}
            ownerConfig={activeOwnerConfig}
            onSelectSubject={handleSelectSubject}
          />
        )}

        {screen === 'dashboard' && (
          <SubjectDashboardView
            subjectCode={activeSubject}
            mlState={mlState}
            ownerConfig={activeOwnerConfig}
            onNavigate={handleNavigate}
            onBackToSubjects={() => handleNavigate('subjects')}
          />
        )}

        {screen === 'question-bank' && (
          <QuestionBankView
            subjectCode={activeSubject}
            selectedUnit={selectedUnit}
            selectedKind={selectedKind}
            activeQuestionId={activeQuestionId}
            mlState={mlState}
            onChangeUnit={(u) => {
              setSelectedUnit(u);
              setMlState((prev) => updateLastUnit(prev, u));
            }}
            onChangeKind={(k) => setSelectedKind(k)}
            onInspectQuestion={handleInspectQuestion}
            onViewAnswer={(item) => handleViewAnswer(item, 'question-bank')}
          />
        )}

        {screen === 'model-papers' && (
          <ModelPapersView
            subjectCode={activeSubject}
            mlState={mlState}
            onViewAnswer={(item) => handleViewAnswer(item, 'model-papers')}
          />
        )}

        {screen === 'answer' && (() => {
          const validItem =
            (answerItem && answerItem.subject === activeSubject ? answerItem : null) ??
            getQuestionsForSubject(activeSubject).find((q) => q.subject === activeSubject) ??
            null;
          if (!validItem) {
            return (
              <SubjectDashboardView
                subjectCode={activeSubject}
                mlState={mlState}
                ownerConfig={activeOwnerConfig}
                onNavigate={handleNavigate}
                onBackToSubjects={() => handleNavigate('subjects')}
              />
            );
          }
          return (
            <ExamAnswerView
              item={validItem}
              mlState={mlState}
              ownerConfig={activeOwnerConfig}
              onBack={handleBackFromAnswer}
              onChangeModes={handleChangeModes}
              onToggleRevised={handleToggleRevised}
              onToggleBookmark={handleToggleBookmark}
            />
          );
        })()}

        {screen === 'revision-desk' && (
          <RevisionDeskView
            subjectCode={activeSubject}
            onOpenCard={(list, idx) => {
              setRefCards(list);
              setRefIndex(idx);
              setScreen('reference-card');
              window.scrollTo(0, 0);
            }}
          />
        )}

        {screen === 'reference-card' && (
          <ReferenceCardView
            cards={refCards}
            initialIndex={refIndex}
            onBack={() => handleNavigate('revision-desk')}
          />
        )}

        {screen === 'study-planner' && (
          <StudyPlannerView
            subjectCode={activeSubject}
            mlState={mlState}
            onStartQuestion={(item) => {
              setMlState((prev) =>
                appendMlEvent(
                  { ...prev, completedSessions: prev.completedSessions + 1 },
                  { type: 'session_start', subject: item.subject, topicId: item.topicId }
                )
              );
              handleViewAnswer(item, 'question-bank');
            }}
          />
        )}

        {screen === 'my-preparation' && (
          <MyPreparationView
            subjectCode={activeSubject}
            mlState={mlState}
            onSelectTargetGrade={(g: RankLetter) => setMlState((prev) => updateTargetGrade(prev, g))}
            onResumeUnit={(u) => handleNavigate('question-bank', { unit: u })}
          />
        )}

        {screen === 'settings' && (
          <SettingsView
            mlState={mlState}
            activeTheme={theme}
            reducedMotion={reducedMotion}
            publishedOwnerConfig={publishedOwnerConfig}
            previewOwnerConfig={previewOwnerConfig}
            onUpdateName={(n) => setMlState((prev) => ({ ...prev, studentName: n }))}
            onSelectTheme={handleSelectTheme}
            onToggleReducedMotion={handleToggleReducedMotion}
            onOpenProofLibrary={() => handleNavigate('proof-library')}
            onPreviewOwnerConfig={(cfg) => {
              setPreviewOwnerConfig(cfg);
              setTheme(cfg.defaultTheme);
            }}
            onPublishOwnerConfig={(cfg) => {
              setPreviewOwnerConfig(null);
              setPublishedOwnerConfig(cfg);
              saveOwnerPublishedConfig(cfg);
              setTheme(cfg.defaultTheme);
              saveStudentTheme(cfg.defaultTheme);
            }}
            onRestoreOwnerDefaults={() => {
              setPreviewOwnerConfig(null);
              saveOwnerPublishedConfig(DEFAULT_OWNER_CONFIG);
              setPublishedOwnerConfig(DEFAULT_OWNER_CONFIG);
              setTheme(DEFAULT_OWNER_CONFIG.defaultTheme);
              saveStudentTheme(DEFAULT_OWNER_CONFIG.defaultTheme);
            }}
          />
        )}

        {screen === 'proof-library' && (
          <ProofLibraryView
            initialSubject={activeSubject}
            onOpenPaper={(pid) => {
              setProofPaperId(pid);
              handleNavigate('paper-reader');
            }}
          />
        )}

        {screen === 'paper-reader' && (
          <PaperReaderView
            paperId={proofPaperId}
            onBack={() => handleNavigate('proof-library')}
          />
        )}
      </AppShell>
    </div>
  );
};
