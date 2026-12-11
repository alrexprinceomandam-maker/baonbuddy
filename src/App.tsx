import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CalendarDays,
  ChevronDown,
  Home,
  Info,
  LogIn,
  LogOut,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { AboutUsSection } from './components/AboutUsSection';
import { AdvisorDetailsCards, AdvisorHero } from './components/AdvisorHero';
import { DailyExpenseCalendar } from './components/DailyExpenseCalendar';
import {
  AccountModalTab,
  DemoLoginModal,
} from './components/DemoLoginModal';
import {
  InterviewValues,
  IntroInterviewModal,
} from './components/IntroInterviewModal';
import { LargeExpenseModal } from './components/LargeExpenseModal';
import { PlayerHud } from './components/PlayerHud';
import {
  ExpenseBarDrawer,
  QuickCategoryLogger,
} from './components/QuickCategoryLogger';
import { ResetHpModal } from './components/ResetHpModal';
import { SpendingControls } from './components/SpendingControls';
import { CampusTipsCard } from './components/WeeklySnapshot';
import {
  AllowanceCycle,
  CharacterId,
  DEFAULT_ALLOWANCE_AMOUNT,
  DEFAULT_ALLOWANCE_CYCLE,
  DEFAULT_DAILY_BUDGET,
  DEFAULT_SAVING_GOAL_ITEM,
  DEFAULT_TARGET_SAVINGS,
  DemoUserProfile,
  ExpenseCategory,
  ExpenseItem,
  QUICK_EXPENSES,
  QuickExpense,
  SpendingEvent,
  getAdvisorReaction,
  getCharacterById,
  isUnrealisticExpenseAmount,
  loadActiveProfileId,
  loadDemoProfiles,
  loadGuestState,
  loadQuickTaps,
  saveActiveProfileId,
  saveDemoProfiles,
  saveGuestState,
  saveQuickTaps,
} from './data/sampleBudget';

type NavTab = 'home' | 'calendar' | 'about';

function getCurrentTimeLabel(): string {
  const now = new Date();
  return now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');

  const [profiles, setProfiles] = useState<DemoUserProfile[]>(() =>
    loadDemoProfiles()
  );
  const [activeProfileId, setActiveProfileId] = useState<string | null>(() => {
    const savedProfiles = loadDemoProfiles();
    const savedActiveId = loadActiveProfileId();
    if (
      savedActiveId &&
      savedProfiles.some((profile) => profile.id === savedActiveId)
    ) {
      return savedActiveId;
    }
    return savedProfiles[0]?.id ?? null;
  });

  const activeProfile = useMemo(
    () => profiles.find((p) => p.id === activeProfileId) ?? null,
    [profiles, activeProfileId]
  );

  const [initialGuest] = useState(() => loadGuestState());

  const [characterId, setCharacterId] = useState<CharacterId>(
    () => activeProfile?.characterId ?? initialGuest?.characterId ?? 'kuya-buddy'
  );
  const [allowanceCycle, setAllowanceCycle] = useState<AllowanceCycle>(
    () =>
      activeProfile?.allowanceCycle ??
      initialGuest?.allowanceCycle ??
      DEFAULT_ALLOWANCE_CYCLE
  );
  const [allowanceAmount, setAllowanceAmount] = useState<number>(
    () =>
      activeProfile?.allowanceAmount ??
      initialGuest?.allowanceAmount ??
      DEFAULT_ALLOWANCE_AMOUNT
  );
  const [savingGoalItem, setSavingGoalItem] = useState<string>(
    () =>
      activeProfile?.savingGoalItem ??
      initialGuest?.savingGoalItem ??
      DEFAULT_SAVING_GOAL_ITEM
  );
  const [targetSavings, setTargetSavings] = useState<number>(
    () =>
      activeProfile?.targetSavings ??
      initialGuest?.targetSavings ??
      DEFAULT_TARGET_SAVINGS
  );
  const [baseDailyBudget, setBaseDailyBudget] = useState<number>(
    () =>
      activeProfile?.dailyBudget ??
      initialGuest?.dailyBudget ??
      DEFAULT_DAILY_BUDGET
  );
  const [carriedDebt, setCarriedDebt] = useState<number>(
    () => activeProfile?.carriedDebt ?? initialGuest?.carriedDebt ?? 0
  );
  const [extraMoney, setExtraMoney] = useState<number>(
    () => activeProfile?.extraMoney ?? initialGuest?.extraMoney ?? 0
  );
  const [expenses, setExpenses] = useState<ExpenseItem[]>(
    () => activeProfile?.expenses ?? initialGuest?.expenses ?? []
  );
  const [pastDaysCleared, setPastDaysCleared] = useState<boolean>(() =>
    activeProfile
      ? Boolean(activeProfile.pastDaysCleared ?? true)
      : Boolean(initialGuest?.pastDaysCleared ?? true)
  );

  const [quickTaps, setQuickTaps] = useState<QuickExpense[]>(
    () => activeProfile?.quickTaps ?? loadQuickTaps()
  );

  const [lastEvent, setLastEvent] = useState<SpendingEvent>({
    type: activeProfile ? 'profile_loaded' : 'initial',
  });
  const [reactionKey, setReactionKey] = useState<number>(0);

  const [isDemoLoginOpen, setIsDemoLoginOpen] = useState<boolean>(
    () => loadDemoProfiles().length === 0
  );
  const [accountModalTab, setAccountModalTab] = useState<AccountModalTab>(() =>
    loadDemoProfiles().length === 0 ? 'create' : 'login'
  );
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState<boolean>(false);
  const accountMenuRef = useRef<HTMLDivElement | null>(null);

  const [isInterviewOpen, setIsInterviewOpen] = useState<boolean>(false);
  const [isResetHpOpen, setIsResetHpOpen] = useState<boolean>(false);
  const [isExpenseDrawerOpen, setIsExpenseDrawerOpen] = useState<boolean>(false);
  const [pendingLargeExpense, setPendingLargeExpense] = useState<{
    name: string;
    amount: number;
    category: ExpenseCategory;
  } | null>(null);

  const maxBudget = baseDailyBudget + extraMoney;
  const effectiveBudget = maxBudget - carriedDebt;

  const totalSpent = useMemo(
    () => expenses.reduce((sum, item) => sum + item.amount, 0),
    [expenses]
  );

  const balance = effectiveBudget - totalSpent;

  const activeCharacter = useMemo(
    () => getCharacterById(characterId),
    [characterId]
  );

  const reaction = useMemo(
    () =>
      getAdvisorReaction(maxBudget, carriedDebt + totalSpent, lastEvent, {
        nickname: activeProfile?.nickname,
        characterName: activeCharacter.name,
        savingGoalItem,
        targetSavings,
        reactionKey,
      }),
    [
      maxBudget,
      carriedDebt,
      totalSpent,
      lastEvent,
      activeProfile?.nickname,
      activeCharacter.name,
      savingGoalItem,
      targetSavings,
      reactionKey,
    ]
  );

  useEffect(() => {
    saveQuickTaps(quickTaps);
  }, [quickTaps]);

  // Always save records locally (per-account when signed in, or guest storage otherwise)
  useEffect(() => {
    if (!activeProfileId) {
      saveGuestState({
        allowanceCycle,
        allowanceAmount,
        savingGoalItem,
        targetSavings,
        dailyBudget: baseDailyBudget,
        extraMoney,
        carriedDebt,
        pastDaysCleared,
        characterId,
        expenses,
      });
      return;
    }

    setProfiles((prev) => {
      const idx = prev.findIndex((p) => p.id === activeProfileId);
      if (idx === -1) return prev;
      const updated: DemoUserProfile = {
        ...prev[idx],
        characterId,
        allowanceCycle,
        allowanceAmount,
        savingGoalItem,
        targetSavings,
        dailyBudget: baseDailyBudget,
        extraMoney,
        carriedDebt,
        pastDaysCleared,
        quickTaps,
        expenses,
        balance,
        updatedAt: new Date().toISOString(),
      };
      const next = [...prev];
      next[idx] = updated;
      saveDemoProfiles(next);
      return next;
    });
  }, [
    activeProfileId,
    characterId,
    allowanceCycle,
    allowanceAmount,
    savingGoalItem,
    targetSavings,
    baseDailyBudget,
    extraMoney,
    carriedDebt,
    pastDaysCleared,
    quickTaps,
    expenses,
    balance,
  ]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsDemoLoginOpen(false);
        setIsInterviewOpen(false);
        setIsResetHpOpen(false);
        setIsExpenseDrawerOpen(false);
        setIsAccountMenuOpen(false);
        setPendingLargeExpense(null);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        isAccountMenuOpen &&
        accountMenuRef.current &&
        !accountMenuRef.current.contains(e.target as Node)
      ) {
        setIsAccountMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isAccountMenuOpen]);

  const handleSelectTab = (tab: NavTab) => {
    setIsExpenseDrawerOpen(false);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddExpense = (
    name: string,
    amount: number,
    category: ExpenseCategory
  ) => {
    const cleanName = name.trim();
    const rounded = Math.round(amount);
    if (!cleanName || !Number.isFinite(rounded) || rounded <= 0) return;

    const newItem: ExpenseItem = {
      id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName,
      amount: rounded,
      category,
      time: getCurrentTimeLabel(),
    };
    setExpenses((prev) => [newItem, ...prev]);
    setLastEvent({ type: 'add', itemName: cleanName, amount: rounded, category });
    setReactionKey((k) => k + 1);
  };

  const handleRequestTapExpense = (
    name: string,
    amount: number,
    category: ExpenseCategory
  ) => {
    const cleanName = name.trim();
    const rounded = Math.round(amount);
    if (!cleanName || !Number.isFinite(rounded) || rounded <= 0) return;

    if (isUnrealisticExpenseAmount(rounded, maxBudget)) {
      setIsExpenseDrawerOpen(false);
      setPendingLargeExpense({ name: cleanName, amount: rounded, category });
      return;
    }

    handleAddExpense(cleanName, rounded, category);
  };

  const handleAddCustomQuickTap = (
    name: string,
    amount: number,
    category: ExpenseCategory
  ) => {
    const cleanName = name.trim();
    const rounded = Math.round(amount);
    if (!cleanName || !Number.isFinite(rounded) || rounded <= 0) return;

    const newTap: QuickExpense = {
      id: `qt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName,
      amount: rounded,
      category,
    };
    setQuickTaps((prev) => [...prev, newTap]);
    handleAddExpense(cleanName, rounded, category);
  };

  const handleDeleteQuickTap = (id: string) => {
    setQuickTaps((prev) => prev.filter((item) => item.id !== id));
  };

  const handleRestoreDefaultQuickTaps = () => {
    setQuickTaps(QUICK_EXPENSES);
  };

  const handleAddExtraMoney = (amount: number) => {
    const rounded = Math.round(amount);
    if (!Number.isFinite(rounded) || rounded <= 0) return;
    setExtraMoney((prev) => prev + rounded);
    setLastEvent({ type: 'extra_money', amount: rounded });
    setReactionKey((k) => k + 1);
  };

  const handleConfirmResetHp = () => {
    setExtraMoney(0);
    setCarriedDebt(0);
    setExpenses([]);
    setLastEvent({ type: 'reset_hp', amount: baseDailyBudget });
    setReactionKey((k) => k + 1);
    setIsResetHpOpen(false);
  };

  const handleSimulateMidnightReset = () => {
    const yesterdaysDebt = balance < 0 ? Math.abs(balance) : 0;
    setCarriedDebt(yesterdaysDebt);
    setExtraMoney(0);
    setExpenses([]);
    setLastEvent({
      type: 'midnight_reset',
      debtCarried: yesterdaysDebt,
    });
    setReactionKey((k) => k + 1);
  };

  const handleRemoveExpense = (id: string) => {
    const target = expenses.find((item) => item.id === id);
    setExpenses((prev) => prev.filter((item) => item.id !== id));
    setLastEvent({
      type: 'remove',
      itemName: target?.name,
      amount: target?.amount,
      category: target?.category,
    });
    setReactionKey((k) => k + 1);
  };

  const handleUndoLastEntry = () => {
    if (expenses.length === 0) return;
    const latest = expenses[0];
    setExpenses((prev) => prev.slice(1));
    setLastEvent({
      type: 'undo',
      itemName: latest.name,
      amount: latest.amount,
      category: latest.category,
    });
    setReactionKey((k) => k + 1);
  };

  const handleSaveInterview = (values: InterviewValues) => {
    if (
      !Number.isFinite(values.dailyBudget) ||
      values.dailyBudget <= 0 ||
      !Number.isFinite(values.allowanceAmount) ||
      values.allowanceAmount <= 0 ||
      !Number.isFinite(values.targetSavings) ||
      values.targetSavings <= 0 ||
      !values.savingGoalItem.trim()
    ) {
      return;
    }
    setAllowanceCycle(values.allowanceCycle);
    setAllowanceAmount(values.allowanceAmount);
    setSavingGoalItem(values.savingGoalItem);
    setTargetSavings(values.targetSavings);
    setBaseDailyBudget(values.dailyBudget);
    setLastEvent({ type: 'interview_saved', amount: values.dailyBudget });
    setReactionKey((k) => k + 1);
    setIsInterviewOpen(false);
  };

  const restoreProfileState = (found: DemoUserProfile) => {
    setActiveProfileId(found.id);
    saveActiveProfileId(found.id);
    setCharacterId(found.characterId ?? 'kuya-buddy');
    setAllowanceCycle(found.allowanceCycle);
    setAllowanceAmount(found.allowanceAmount);
    setSavingGoalItem(found.savingGoalItem);
    setTargetSavings(found.targetSavings);
    setBaseDailyBudget(found.dailyBudget);
    setExtraMoney(found.extraMoney ?? 0);
    setCarriedDebt(found.carriedDebt ?? 0);
    setPastDaysCleared(Boolean(found.pastDaysCleared ?? true));
    setQuickTaps(found.quickTaps ?? QUICK_EXPENSES);
    setExpenses(found.expenses ?? []);
    setLastEvent({ type: 'profile_loaded' });
    setReactionKey((k) => k + 1);
    setIsDemoLoginOpen(false);
    setIsAccountMenuOpen(false);
  };

  const handleCreateAccount = (payload: {
    email: string;
    password: string;
    nickname: string;
    characterId: CharacterId;
  }): { ok: boolean; error?: string } => {
    const emailNorm = payload.email.trim().toLowerCase();
    const existing = profiles.find(
      (p) => p.email?.trim().toLowerCase() === emailNorm
    );
    if (existing) {
      return {
        ok: false,
        error:
          'An account with this email already exists — try logging in or switching accounts.',
      };
    }

    const newProfile: DemoUserProfile = {
      id: `acct-${Date.now()}`,
      nickname: payload.nickname,
      email: payload.email.trim(),
      password: payload.password,
      characterId: payload.characterId,
      allowanceCycle: DEFAULT_ALLOWANCE_CYCLE,
      allowanceAmount: DEFAULT_ALLOWANCE_AMOUNT,
      savingGoalItem: DEFAULT_SAVING_GOAL_ITEM,
      targetSavings: DEFAULT_TARGET_SAVINGS,
      dailyBudget: DEFAULT_DAILY_BUDGET,
      extraMoney: 0,
      carriedDebt: 0,
      pastDaysCleared: true,
      quickTaps: QUICK_EXPENSES,
      expenses: [],
      balance: DEFAULT_DAILY_BUDGET,
      updatedAt: new Date().toISOString(),
    };

    const nextProfiles = [newProfile, ...profiles];
    setProfiles(nextProfiles);
    saveDemoProfiles(nextProfiles);
    restoreProfileState(newProfile);
    setIsInterviewOpen(true);
    return { ok: true };
  };

  const handleLoginAccount = (
    email: string,
    password: string
  ): { ok: boolean; error?: string; notFound?: boolean } => {
    const emailNorm = email.trim().toLowerCase();
    const found = profiles.find(
      (p) => p.email?.trim().toLowerCase() === emailNorm
    );
    if (!found) {
      return {
        ok: false,
        notFound: true,
        error: 'No saved account found for this email yet.',
      };
    }

    if ((found.password ?? '') !== password) {
      return {
        ok: false,
        error: 'Incorrect password for this account.',
      };
    }

    restoreProfileState(found);
    return { ok: true };
  };

  const handleSelectDemoUser = (profileId: string) => {
    const found = profiles.find((p) => p.id === profileId);
    if (!found) return;
    restoreProfileState(found);
  };

  const handleLogout = () => {
    setActiveProfileId(null);
    saveActiveProfileId(null);
    setIsAccountMenuOpen(false);
    setAccountModalTab('login');
    setIsDemoLoginOpen(true);
  };

  const openAccountModal = (tab: AccountModalTab) => {
    setIsAccountMenuOpen(false);
    setAccountModalTab(tab);
    setIsDemoLoginOpen(true);
  };

  const navItems: { id: NavTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'calendar', label: 'Calendar' },
    { id: 'about', label: 'About Us' },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-slate-900 flex flex-col overflow-x-clip">
      {/* Top Bar: Brand + Nav Tabs + Far-Right Demo & Compact Player HUD */}
      <header className="relative md:sticky md:top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-8">
          <button
            type="button"
            onClick={() => handleSelectTab('home')}
            className="text-base sm:text-2xl font-display font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            BaonBuddy
          </button>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-3 xl:gap-6 text-base font-semibold min-w-0"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[48px] px-2.5 xl:px-3 py-2 inline-flex items-center whitespace-nowrap shrink-0 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    isActive
                      ? 'border-slate-900 text-slate-900 font-bold'
                      : 'border-transparent text-slate-700 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setIsExpenseDrawerOpen((prev) => !prev)}
              aria-expanded={isExpenseDrawerOpen}
              className={`min-h-[48px] px-3 xl:px-4 py-2 rounded-xl inline-flex items-center gap-2 whitespace-nowrap shrink-0 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                isExpenseDrawerOpen
                  ? 'bg-slate-900 text-white'
                  : 'bg-[#F7F8FA] border border-slate-300 text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Wallet className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Quick Taps</span>
            </button>
          </nav>

          {/* Far Right Zone: Account Name / Log In & Switch Dropdown + Character Picture & HP Bar */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
            <div ref={accountMenuRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => {
                  if (activeProfile) {
                    setIsAccountMenuOpen((prev) => !prev);
                  } else {
                    openAccountModal('login');
                  }
                }}
                aria-expanded={activeProfile ? isAccountMenuOpen : undefined}
                aria-haspopup={activeProfile ? 'menu' : 'dialog'}
                className="min-h-[44px] max-w-[110px] sm:max-w-[160px] px-2.5 sm:px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs sm:text-base font-bold inline-flex items-center gap-1.5 hover:bg-slate-100 active:scale-[0.98] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span className="truncate">
                  {activeProfile ? activeProfile.nickname : 'Log In'}
                </span>
                {activeProfile && (
                  <ChevronDown
                    className="w-4 h-4 shrink-0 text-slate-700"
                    aria-hidden="true"
                  />
                )}
              </button>

              {activeProfile && isAccountMenuOpen && (
                <div
                  role="menu"
                  aria-label="Account options"
                  className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200 bg-white shadow-xl p-2 z-50 text-slate-900"
                >
                  <div className="px-3 py-2 border-b border-slate-200 mb-1">
                    <p className="text-sm font-display font-extrabold text-slate-900 truncate">
                      {activeProfile.nickname}
                    </p>
                    <p className="text-xs font-semibold text-slate-700 truncate">
                      {activeProfile.email || 'Local account'} ·{' '}
                      {activeCharacter.name}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => openAccountModal('login')}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl text-left text-sm font-bold text-slate-900 inline-flex items-center gap-2.5 hover:bg-slate-100 transition-colors"
                  >
                    <Users className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                    <span>Switch Account</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => openAccountModal('create')}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl text-left text-sm font-bold text-slate-900 inline-flex items-center gap-2.5 hover:bg-slate-100 transition-colors"
                  >
                    <LogIn className="w-4 h-4 text-slate-800 shrink-0" aria-hidden="true" />
                    <span>Log In / Create Account</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => openAccountModal('characters')}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl text-left text-sm font-bold text-slate-900 inline-flex items-center gap-2.5 hover:bg-slate-100 transition-colors"
                  >
                    <Sparkles className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                    <span>Choose Character (5)</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl text-left text-sm font-bold text-red-700 inline-flex items-center gap-2.5 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Log Out</span>
                  </button>
                </div>
              )}
            </div>

            <PlayerHud
              characterId={characterId}
              mood={reaction.mood}
              remaining={balance}
              budget={maxBudget}
              onClick={() => handleSelectTab('home')}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 pt-3 pb-24 sm:py-8 lg:pb-8 flex flex-col gap-4 sm:gap-8">
        {/* HOME TAB */}
        {activeTab === 'home' && (
          <>
            <AdvisorHero
              characterId={characterId}
              maxBudget={maxBudget}
              carriedDebt={carriedDebt}
              todaySpent={totalSpent}
              reaction={reaction}
              reactionKey={reactionKey}
              nickname={activeProfile?.nickname}
              allowanceCycle={allowanceCycle}
              allowanceAmount={allowanceAmount}
              savingGoalItem={savingGoalItem}
              targetSavings={targetSavings}
              onEditInterview={() => setIsInterviewOpen(true)}
              onSimulateMidnightReset={handleSimulateMidnightReset}
              onChangeCharacter={() => openAccountModal('characters')}
            />

            <QuickCategoryLogger
              quickTaps={quickTaps}
              maxBudget={maxBudget}
              lastExpense={expenses[0] ?? null}
              onLogExpense={handleRequestTapExpense}
              onUndoLastEntry={handleUndoLastEntry}
              onAddCustomQuickTap={handleAddCustomQuickTap}
              onDeleteQuickTap={handleDeleteQuickTap}
              onRestoreDefaultQuickTaps={handleRestoreDefaultQuickTaps}
              onAddExtraMoney={handleAddExtraMoney}
              onRequestResetHp={() => {
                setIsExpenseDrawerOpen(false);
                setIsResetHpOpen(true);
              }}
              onOpenCalendar={() => handleSelectTab('calendar')}
            />

            {/* Mobile-only details panel below quick-tap buttons so above-the-fold fits without scrolling */}
            <div className="lg:hidden">
              <AdvisorDetailsCards
                maxBudget={maxBudget}
                carriedDebt={carriedDebt}
                todaySpent={totalSpent}
                nickname={activeProfile?.nickname}
                allowanceCycle={allowanceCycle}
                allowanceAmount={allowanceAmount}
                savingGoalItem={savingGoalItem}
                targetSavings={targetSavings}
                onEditInterview={() => setIsInterviewOpen(true)}
                onSimulateMidnightReset={handleSimulateMidnightReset}
              />
            </div>

            <SpendingControls
              budget={baseDailyBudget}
              effectiveBudget={effectiveBudget}
              expenses={expenses}
              onRemoveExpense={handleRemoveExpense}
              onUndoLastEntry={handleUndoLastEntry}
            />

            <CampusTipsCard />
          </>
        )}

        {/* CALENDAR TAB */}
        {activeTab === 'calendar' && (
          <>
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-extrabold text-slate-900 leading-tight text-balance">
                Expense Calendar
              </h1>
              <p className="mt-2 text-base sm:text-lg text-slate-800">
                Switch cleanly between Today, Weekly, and Monthly views.
              </p>
            </div>

            <DailyExpenseCalendar
              budget={effectiveBudget}
              todayExpenses={expenses}
              pastDaysCleared={pastDaysCleared}
            />
          </>
        )}

        {/* ABOUT US TAB */}
        {activeTab === 'about' && (
          <>
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-extrabold text-slate-900 leading-tight text-balance">
                About Us &amp; User Guide
              </h1>
              <p className="mt-2 text-base sm:text-lg text-slate-800">
                Quick guide and team roster.
              </p>
            </div>

            <AboutUsSection />
          </>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-base text-slate-600">
          <p className="font-semibold text-slate-800">BaonBuddy</p>
          <p>Sample daily allowance tracker built for college students.</p>
        </div>
      </footer>

      {/* Daily Budget Upload Pop-up (triggers every time user logs in) */}
      <IntroInterviewModal
        isOpen={isInterviewOpen}
        activeNickname={activeProfile?.nickname}
        initialValues={{
          allowanceCycle,
          allowanceAmount,
          savingGoalItem,
          targetSavings,
          dailyBudget: baseDailyBudget,
        }}
        onSave={handleSaveInterview}
        onOpenDemoLogin={() => {
          setIsInterviewOpen(false);
          openAccountModal('login');
        }}
        onClose={() => setIsInterviewOpen(false)}
      />

      {/* Account & 5-Character Modal */}
      <DemoLoginModal
        isOpen={isDemoLoginOpen}
        initialTab={accountModalTab}
        profiles={profiles}
        activeProfile={activeProfile}
        activeCharacterId={characterId}
        onClose={() => setIsDemoLoginOpen(false)}
        onCreateAccount={handleCreateAccount}
        onLoginAccount={handleLoginAccount}
        onSelectDemoUser={handleSelectDemoUser}
        onSelectCharacter={(nextCharId) => {
          setCharacterId(nextCharId);
          setLastEvent({ type: 'character_changed' });
          setReactionKey((k) => k + 1);
        }}
        onLogout={handleLogout}
      />

      {/* Quick Taps Drawer (opened from Mobile Bottom Bar or Desktop Quick Taps) */}
      <ExpenseBarDrawer
        isOpen={isExpenseDrawerOpen}
        remainingBalance={balance}
        maxBudget={maxBudget}
        quickTaps={quickTaps}
        lastExpense={expenses[0] ?? null}
        onLogExpense={handleRequestTapExpense}
        onUndoLastEntry={handleUndoLastEntry}
        onAddCustomQuickTap={handleAddCustomQuickTap}
        onDeleteQuickTap={handleDeleteQuickTap}
        onRestoreDefaultQuickTaps={handleRestoreDefaultQuickTaps}
        onAddExtraMoney={handleAddExtraMoney}
        onRequestResetHp={() => {
          setIsExpenseDrawerOpen(false);
          setIsResetHpOpen(true);
        }}
        onOpenCalendar={() => handleSelectTab('calendar')}
        onClose={() => setIsExpenseDrawerOpen(false)}
      />

      {/* Unrealistic Expense Amount Warning Modal */}
      <LargeExpenseModal
        pendingExpense={pendingLargeExpense}
        onCancel={() => setPendingLargeExpense(null)}
        onConfirm={() => {
          if (pendingLargeExpense) {
            handleAddExpense(
              pendingLargeExpense.name,
              pendingLargeExpense.amount,
              pendingLargeExpense.category
            );
          }
          setPendingLargeExpense(null);
        }}
      />

      {/* Reset HP Confirmation Modal */}
      <ResetHpModal
        isOpen={isResetHpOpen}
        baseBudget={baseDailyBudget}
        currentBalance={balance}
        expenseCount={expenses.length}
        carriedDebt={carriedDebt}
        onCancel={() => setIsResetHpOpen(false)}
        onConfirm={handleConfirmResetHp}
      />

      {/* Mobile & Tablet Bottom Navigation Bar (Home, Quick Taps, Calendar, About Us) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 min-h-[64px] px-1.5 py-1 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-4 gap-1.5 items-stretch"
      >
        <button
          type="button"
          onClick={() => handleSelectTab('home')}
          aria-current={activeTab === 'home' && !isExpenseDrawerOpen ? 'page' : undefined}
          className={`min-h-[54px] px-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-1 text-[11px] sm:text-xs font-bold leading-tight text-center transition-colors active:scale-[0.97] ${
            activeTab === 'home' && !isExpenseDrawerOpen
              ? 'bg-slate-900 text-white'
              : 'text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Home className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Home</span>
        </button>

        <button
          type="button"
          onClick={() => setIsExpenseDrawerOpen((prev) => !prev)}
          aria-expanded={isExpenseDrawerOpen}
          className={`min-h-[54px] px-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-1 text-[11px] sm:text-xs font-bold leading-tight text-center transition-colors active:scale-[0.97] ${
            isExpenseDrawerOpen
              ? 'bg-emerald-700 text-white'
              : 'bg-emerald-50 text-slate-900 border border-emerald-300 hover:bg-emerald-100'
          }`}
        >
          <Wallet className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Quick Taps</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelectTab('calendar')}
          aria-current={activeTab === 'calendar' && !isExpenseDrawerOpen ? 'page' : undefined}
          className={`min-h-[54px] px-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-1 text-[11px] sm:text-xs font-bold leading-tight text-center transition-colors active:scale-[0.97] ${
            activeTab === 'calendar' && !isExpenseDrawerOpen
              ? 'bg-slate-900 text-white'
              : 'text-slate-900 hover:bg-slate-100'
          }`}
        >
          <CalendarDays className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Calendar</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelectTab('about')}
          aria-current={activeTab === 'about' && !isExpenseDrawerOpen ? 'page' : undefined}
          className={`min-h-[54px] px-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-1 text-[11px] sm:text-xs font-bold leading-tight text-center transition-colors active:scale-[0.97] ${
            activeTab === 'about' && !isExpenseDrawerOpen
              ? 'bg-slate-900 text-white'
              : 'text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Info className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>About Us</span>
        </button>
      </nav>
    </div>
  );
}
