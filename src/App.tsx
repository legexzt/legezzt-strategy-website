import React, { useCallback, useEffect, useState } from 'react';
import { getProofPdfById, getProofPdfsForSubject } from './data/proofCatalog';
import { buildAllRevisionCards } from './data/revisionDeckBuilder';
import { getQuestionsForSubject } from './data/subjectBankRegistry';
import { SUBJECT_BY_CODE } from './data/subjectsCatalog';
import {
  DEFAULT_OWNER_CONFIG,
  appendMlEvent,
  clearReducedMotionPreference,
  hasExplicitReducedMotionPreference,
  loadMlStudentState,
  loadReducedMotionPreference,
  loadStudentTheme,
  saveMlStudentState,
  saveReducedMotionPreference,
  saveStudentTheme,
  updateLastUnit,
  updatePreferredModes,
} from './data/mlEngine';
import {
  completeProfileOnboarding,
  disconnectProfileSession,
  loadProfile,
  removeProfile,
  resumeProfileSession,
  updateProfileName,
  type StudentProfile,
} from './data/profileStore';
import type { UnitName } from './types/befa';
import type {
  AnswerDifficulty,
  AnswerLength,
  MlStudentState,
  ScreenId,
  SubjectCode,
  ThemeName,
} from './types/app';
import type { UnifiedQuestionItem } from './types/subjectBank';
import {
  buildDocumentTitle,
  parseHashRoute,
  serializeHashRoute,
} from './utils/hashRouter';
import { AppShell } from './components/AppShell';
import { EntranceView } from './components/EntranceView';
import { OnboardingPresentation } from './components/OnboardingPresentation';
import { ExamAnswerView } from './components/ExamAnswerView';
import { ModelPapersView } from './components/ModelPapersView';
import { MyPreparationView } from './components/MyPreparationView';
import { PaperReaderView } from './components/PaperReaderView';
import { ProofLibraryView } from './components/ProofLibraryView';
import { QuestionBankView, type QuestionKindFilter } from './components/QuestionBankView';
import { ReferenceCardView, type ReferenceCardPayload } from './components/ReferenceCardView';
import { RevisionDeskView } from './components/RevisionDeskView';
import { SettingsView } from './components/SettingsView';
import { StudyPlannerView } from './components/StudyPlannerView';
import { SubjectCoversView } from './components/SubjectCoversView';
import { SubjectDashboardView } from './components/SubjectDashboardView';

export const App: React.FC = () => {
  const [profile, setProfile] = useState<StudentProfile>(() => loadProfile());
  const [replayOnboarding, setReplayOnboarding] = useState<boolean>(false);
  const [mlState, setMlState] = useState<MlStudentState>(() => {
    const base = loadMlStudentState();
    const loaded = loadProfile();
    return loaded.onboardingCompleted ? { ...base, studentName: loaded.name } : base;
  });
  const [theme, setTheme] = useState<ThemeName>(() =>
    loadStudentTheme(DEFAULT_OWNER_CONFIG.defaultTheme)
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    loadReducedMotionPreference()
  );
  const [motionIsExplicit, setMotionIsExplicit] = useState<boolean>(() =>
    hasExplicitReducedMotionPreference()
  );

  // Resolve initial route cleanly from window.location.hash so refresh & deep-links preserve context
  const [initialRoute] = useState(() => {
    const defaults = {
      activeSubject: 'BEFA' as SubjectCode,
      selectedUnit: (mlState.lastActiveUnit || 'Unit I') as UnitName,
      selectedKind: 'ALL' as QuestionKindFilter,
      proofPaperId: 'befa-mp-1',
    };
    return parseHashRoute(window.location.hash, defaults);
  });

  const [screen, setScreen] = useState<ScreenId>(() => {
    if (profile.onboardingCompleted && profile.sessionActive && initialRoute.screen === 'entrance') {
      return 'subjects';
    }
    return initialRoute.screen;
  });
  const [activeSubject, setActiveSubject] = useState<SubjectCode>(
    initialRoute.activeSubject ?? 'BEFA'
  );
  const [selectedUnit, setSelectedUnit] = useState<UnitName>(
    initialRoute.selectedUnit ?? mlState.lastActiveUnit ?? 'Unit I'
  );
  const [selectedKind, setSelectedKind] = useState<QuestionKindFilter>(
    initialRoute.selectedKind ?? 'ALL'
  );
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(
    initialRoute.activeQuestionId ?? null
  );
  const [answerItem, setAnswerItem] = useState<UnifiedQuestionItem | null>(() => {
    if (initialRoute.screen === 'answer' && initialRoute.activeQuestionId) {
      const subj = initialRoute.activeSubject ?? 'BEFA';
      return (
        getQuestionsForSubject(subj).find((q) => q.id === initialRoute.activeQuestionId) ?? null
      );
    }
    return null;
  });
  const [returnScreen, setReturnScreen] = useState<ScreenId>('question-bank');
  const [savedScrollY, setSavedScrollY] = useState<number>(0);

  const [refCards, setRefCards] = useState<ReferenceCardPayload[]>(() =>
    initialRoute.screen === 'reference-card'
      ? buildAllRevisionCards(initialRoute.activeSubject ?? 'BEFA')
      : []
  );
  const [refIndex, setRefIndex] = useState<number>(initialRoute.refIndex ?? 0);
  const [proofPaperId, setProofPaperId] = useState<string>(
    initialRoute.proofPaperId ?? 'befa-mp-1'
  );

  // Sync theme & reduced-motion attributes to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-reduced-motion', String(reducedMotion));
  }, [theme, reducedMotion]);

  // Listen to OS prefers-reduced-motion changes when student hasn't explicitly overridden
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const handleOsChange = (e: MediaQueryListEvent) => {
      if (!hasExplicitReducedMotionPreference()) {
        setReducedMotion(e.matches);
      }
    };
    mq.addEventListener('change', handleOsChange);
    return () => mq.removeEventListener('change', handleOsChange);
  }, []);

  // Persist study state cleanly
  useEffect(() => {
    saveMlStudentState(mlState);
  }, [mlState]);

  // Synchronize URL hash and page <title> on route state updates
  useEffect(() => {
    const isGated = !profile.onboardingCompleted || !profile.sessionActive || replayOnboarding;
    const effectiveScreen: ScreenId = isGated ? 'entrance' : screen;
    const nextHash = serializeHashRoute({
      screen: effectiveScreen,
      activeSubject,
      selectedUnit,
      selectedKind,
      activeQuestionId: answerItem?.id ?? activeQuestionId,
      proofPaperId,
      refIndex,
    });
    if (!isGated || window.location.hash === '' || window.location.hash === '#/' || !window.location.hash) {
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
    }

    const detail =
      effectiveScreen === 'answer' && answerItem
        ? answerItem.topicName
        : effectiveScreen === 'paper-reader'
          ? getProofPdfById(proofPaperId)?.title
          : effectiveScreen === 'reference-card' && refCards[refIndex]
            ? refCards[refIndex].title
            : undefined;
    document.title = buildDocumentTitle(effectiveScreen, activeSubject, detail);
  }, [
    profile.onboardingCompleted,
    profile.sessionActive,
    replayOnboarding,
    screen,
    activeSubject,
    selectedUnit,
    selectedKind,
    activeQuestionId,
    answerItem,
    proofPaperId,
    refIndex,
    refCards,
  ]);

  // Support browser Back / Forward via hashchange
  const applyHashRoute = useCallback(() => {
    const parsed = parseHashRoute(window.location.hash, {
      activeSubject,
      selectedUnit,
      selectedKind,
      proofPaperId,
    });
    const nextSubj = parsed.activeSubject ?? activeSubject;
    if (parsed.activeSubject) setActiveSubject(parsed.activeSubject);
    if (parsed.selectedUnit) setSelectedUnit(parsed.selectedUnit);
    if (parsed.selectedKind) setSelectedKind(parsed.selectedKind);
    if (parsed.proofPaperId) setProofPaperId(parsed.proofPaperId);

    if (parsed.screen === 'answer') {
      const qid = parsed.activeQuestionId;
      const found = qid ? getQuestionsForSubject(nextSubj).find((q) => q.id === qid) ?? null : null;
      setAnswerItem(found);
      setActiveQuestionId(found?.id ?? qid ?? null);
      setScreen(found ? 'answer' : 'question-bank');
      return;
    }

    if (parsed.screen === 'reference-card') {
      const deck = buildAllRevisionCards(nextSubj);
      setRefCards(deck);
      setRefIndex(Math.min(parsed.refIndex ?? 0, Math.max(0, deck.length - 1)));
    }

    if (parsed.screen === 'entrance' && profile.onboardingCompleted && profile.sessionActive && !replayOnboarding) {
      setScreen('subjects');
      return;
    }

    setScreen(parsed.screen);
  }, [activeSubject, selectedUnit, selectedKind, proofPaperId, profile.onboardingCompleted, profile.sessionActive, replayOnboarding]);

  useEffect(() => {
    window.addEventListener('hashchange', applyHashRoute);
    return () => window.removeEventListener('hashchange', applyHashRoute);
  }, [applyHashRoute]);

  const recordVisitAndEnter = (resolvedName: string, targetScreen?: ScreenId) => {
    setMlState((prev) =>
      appendMlEvent(
        {
          ...prev,
          studentName: resolvedName,
          visitCount: prev.visitCount + 1,
        },
        {
          type: 'visit',
          subject: activeSubject,
          detail: resolvedName || 'guest',
        }
      )
    );
    const destination =
      targetScreen && targetScreen !== 'entrance'
        ? targetScreen
        : initialRoute.screen !== 'entrance'
          ? initialRoute.screen
          : 'subjects';
    setScreen(destination);
    window.scrollTo(0, 0);
  };

  const handleOnboardingSubmit = (enteredName: string) => {
    const nextProfile = completeProfileOnboarding(enteredName);
    setProfile(nextProfile);
    setReplayOnboarding(false);
    recordVisitAndEnter(nextProfile.name);
  };

  const handleEntranceComplete = (enteredName: string) => {
    const clean = enteredName.trim();
    let updated = resumeProfileSession();
    if (clean !== updated.name) {
      updated = updateProfileName(clean);
    }
    setProfile(updated);
    setReplayOnboarding(false);
    recordVisitAndEnter(updated.name);
  };

  const handleDisconnectProfile = () => {
    const nextProfile = disconnectProfileSession();
    setProfile(nextProfile);
    setReplayOnboarding(false);
    setScreen('entrance');
    window.history.pushState(null, '', '#/');
    window.scrollTo(0, 0);
  };

  const handleRemoveProfile = () => {
    const nextProfile = removeProfile();
    setProfile(nextProfile);
    setReplayOnboarding(false);
    setMlState((prev) => ({ ...prev, studentName: '' }));
    setScreen('entrance');
    window.history.pushState(null, '', '#/');
    window.scrollTo(0, 0);
  };

  const handleSelectSubject = (code: SubjectCode, keepScreen?: ScreenId) => {
    setActiveSubject(code);
    setActiveQuestionId(null);
    setAnswerItem(null);
    setSelectedUnit('Unit I');
    setSelectedKind('ALL');
    setMlState((prev) => updateLastUnit(prev, 'Unit I'));
    const docs = getProofPdfsForSubject(code);
    if (docs[0]) setProofPaperId(docs[0].id);

    const target: ScreenId =
      keepScreen &&
      ['dashboard', 'question-bank', 'model-papers', 'revision-desk', 'study-planner', 'my-preparation', 'proof-library'].includes(
        keepScreen
      )
        ? keepScreen
        : keepScreen === 'answer'
          ? 'question-bank'
          : keepScreen === 'reference-card'
            ? 'revision-desk'
            : 'dashboard';

    setScreen(target);
    window.scrollTo(0, 0);
  };

  const handleNavigate = (
    nextScreen: ScreenId,
    opts?: { unit?: UnitName; kind?: 'SAQ' | 'LAQ' }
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
    setMotionIsExplicit(true);
    saveReducedMotionPreference(val);
  };

  const handleResetReducedMotion = () => {
    const osVal = clearReducedMotionPreference();
    setMotionIsExplicit(false);
    setReducedMotion(osVal);
  };

  if (!profile.onboardingCompleted || replayOnboarding) {
    return (
      <div className="app-root">
        <OnboardingPresentation
          initialName={profile.onboardingCompleted ? profile.name : mlState.studentName}
          reducedMotion={reducedMotion}
          onSubmitProfile={handleOnboardingSubmit}
        />
      </div>
    );
  }

  if (!profile.sessionActive || screen === 'entrance') {
    return (
      <div className="app-root">
        <EntranceView
          initialName={profile.onboardingCompleted ? profile.name : mlState.studentName}
          reducedMotion={reducedMotion}
          ownerConfig={DEFAULT_OWNER_CONFIG}
          isReturningDisconnected={profile.onboardingCompleted}
          onComplete={handleEntranceComplete}
          onReplayOnboarding={() => setReplayOnboarding(true)}
          onRemoveProfile={handleRemoveProfile}
        />
      </div>
    );
  }

  const buildBreadcrumbs = (): Array<{ label: string; screen?: ScreenId }> => {
    const base: Array<{ label: string; screen?: ScreenId }> = [
      { label: 'Subjects', screen: 'subjects' },
    ];
    if (screen === 'subjects') return [{ label: 'Subjects' }];
    if (screen === 'settings') return [...base, { label: 'Settings' }];
    if (screen === 'proof-library') return [...base, { label: 'Sources' }];
    if (screen === 'paper-reader') {
      const docTitle = getProofPdfById(proofPaperId)?.title ?? proofPaperId;
      return [
        ...base,
        { label: 'Sources', screen: 'proof-library' },
        { label: docTitle },
      ];
    }
    base.push({ label: activeSubject, screen: 'dashboard' });
    if (screen === 'dashboard') return [...base, { label: 'Overview' }];
    if (screen === 'question-bank') {
      const kindSuffix = selectedKind === 'ALL' ? '' : ` · ${selectedKind}`;
      return [...base, { label: 'Question bank' }, { label: `${selectedUnit}${kindSuffix}` }];
    }
    if (screen === 'model-papers') return [...base, { label: 'Past papers' }];
    if (screen === 'answer' && answerItem) {
      return [
        ...base,
        { label: answerItem.unit, screen: returnScreen },
        { label: answerItem.topicName },
      ];
    }
    if (screen === 'revision-desk') return [...base, { label: 'Revision notes' }];
    if (screen === 'reference-card') {
      return [...base, { label: 'Revision notes', screen: 'revision-desk' }, { label: 'Reference card' }];
    }
    if (screen === 'study-planner') return [...base, { label: 'Study plan' }];
    if (screen === 'my-preparation') return [...base, { label: 'Study progress' }];
    return base;
  };

  return (
    <div className="app-root">
      <AppShell
        activeScreen={screen}
        activeSubject={activeSubject}
        studentName={profile.onboardingCompleted ? profile.name : mlState.studentName}
        breadcrumbs={buildBreadcrumbs()}
        onNavigate={(s) => handleNavigate(s)}
        onSelectSubject={(code) => handleSelectSubject(code, screen)}
        onDisconnectProfile={handleDisconnectProfile}
        onRemoveProfile={handleRemoveProfile}
      >
        {screen === 'subjects' && (
          <SubjectCoversView
            studentName={mlState.studentName}
            onSelectSubject={(code) => handleSelectSubject(code)}
          />
        )}

        {screen === 'dashboard' && (
          <SubjectDashboardView
            subjectCode={activeSubject}
            mlState={mlState}
            onNavigate={handleNavigate}
            onViewAnswer={(item) => handleViewAnswer(item, 'dashboard')}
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
            onToggleRevised={handleToggleRevised}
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
                onNavigate={handleNavigate}
                onViewAnswer={(item) => handleViewAnswer(item, 'dashboard')}
              />
            );
          }
          return (
            <ExamAnswerView
              item={validItem}
              mlState={mlState}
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
            cards={refCards.length > 0 ? refCards : buildAllRevisionCards(activeSubject)}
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
            onResumeUnit={(u) => handleNavigate('question-bank', { unit: u })}
          />
        )}

        {screen === 'settings' && (
          <SettingsView
            mlState={{
              ...mlState,
              studentName: profile.onboardingCompleted ? profile.name : mlState.studentName,
            }}
            activeTheme={theme}
            reducedMotion={reducedMotion}
            motionIsExplicit={motionIsExplicit}
            onUpdateName={(n) => {
              const updated = updateProfileName(n);
              setProfile(updated);
              setMlState((prev) => ({ ...prev, studentName: updated.name }));
            }}
            onDisconnect={handleDisconnectProfile}
            onRemoveProfile={handleRemoveProfile}
            onSelectTheme={handleSelectTheme}
            onToggleReducedMotion={handleToggleReducedMotion}
            onResetReducedMotion={handleResetReducedMotion}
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
