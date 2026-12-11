import kuyaHappyImg from '../assets/images/advisor_happy_1796983666138.jpg';
import kuyaWorriedImg from '../assets/images/advisor_worried_1796983666203.jpg';
import kuyaDizzyImg from '../assets/images/advisor_dizzy_kuya_1796986392505.jpg';
import ateMayaImg from '../assets/images/char_ate_maya_1796995713192.jpg';
import ateMayaWorriedImg from '../assets/images/char_ate_maya_worried_1796996088997.jpg';
import ateMayaDizzyImg from '../assets/images/char_ate_maya_dizzy_1796996105725.jpg';
import kuyaCarloImg from '../assets/images/char_kuya_carlo_1796995713629.jpg';
import kuyaCarloWorriedImg from '../assets/images/char_kuya_carlo_worried_1796996091089.jpg';
import kuyaCarloDizzyImg from '../assets/images/char_kuya_carlo_dizzy_1796996104546.jpg';
import ateBeaImg from '../assets/images/char_ate_bea_1796995713535.jpg';
import ateBeaWorriedImg from '../assets/images/char_ate_bea_worried_1796996089510.jpg';
import ateBeaDizzyImg from '../assets/images/char_ate_bea_dizzy_1796996105725.jpg';
import kuyaLeoImg from '../assets/images/char_kuya_leo_1796995714207.jpg';
import kuyaLeoWorriedImg from '../assets/images/char_kuya_leo_worried_1796996089363.jpg';
import kuyaLeoDizzyImg from '../assets/images/char_kuya_leo_dizzy_1796996104955.jpg';

export type ExpenseCategory =
  | 'Food'
  | 'Pamasahe'
  | 'Print'
  | 'Wants';

export type AllowanceCycle = 'weekly' | 'monthly';

export type CharacterId =
  | 'kuya-buddy'
  | 'ate-maya'
  | 'kuya-carlo'
  | 'ate-bea'
  | 'kuya-leo';

export interface BuddyCharacter {
  id: CharacterId;
  name: string;
  role: string;
  portraits: {
    happy: string;
    worried: string;
    dizzy: string;
  };
}

export const BUDDY_CHARACTERS: BuddyCharacter[] = [
  {
    id: 'kuya-buddy',
    name: 'Kuya Buddy',
    role: 'Campus Kuya',
    portraits: {
      happy: kuyaHappyImg,
      worried: kuyaWorriedImg,
      dizzy: kuyaDizzyImg,
    },
  },
  {
    id: 'ate-maya',
    name: 'Ate Maya',
    role: 'Study Saver',
    portraits: {
      happy: ateMayaImg,
      worried: ateMayaWorriedImg,
      dizzy: ateMayaDizzyImg,
    },
  },
  {
    id: 'kuya-carlo',
    name: 'Kuya Carlo',
    role: 'Varsity Guard',
    portraits: {
      happy: kuyaCarloImg,
      worried: kuyaCarloWorriedImg,
      dizzy: kuyaCarloDizzyImg,
    },
  },
  {
    id: 'ate-bea',
    name: 'Ate Bea',
    role: 'Honor Planner',
    portraits: {
      happy: ateBeaImg,
      worried: ateBeaWorriedImg,
      dizzy: ateBeaDizzyImg,
    },
  },
  {
    id: 'kuya-leo',
    name: 'Kuya Leo',
    role: 'Commuter Pro',
    portraits: {
      happy: kuyaLeoImg,
      worried: kuyaLeoWorriedImg,
      dizzy: kuyaLeoDizzyImg,
    },
  },
];

export function getCharacterById(id?: string | null): BuddyCharacter {
  return (
    BUDDY_CHARACTERS.find((character) => character.id === id) ??
    BUDDY_CHARACTERS[0]
  );
}

export interface ExpenseItem {
  id: string;
  name: string;
  amount: number;
  category: ExpenseCategory;
  time: string;
}

export interface DemoUserProfile {
  id: string;
  nickname: string;
  email?: string;
  password?: string;
  characterId?: CharacterId;
  allowanceCycle: AllowanceCycle;
  allowanceAmount: number;
  savingGoalItem: string;
  targetSavings: number;
  dailyBudget: number;
  extraMoney?: number;
  carriedDebt?: number;
  pastDaysCleared?: boolean;
  quickTaps?: QuickExpense[];
  expenses: ExpenseItem[];
  balance: number;
  updatedAt: string;
}

export interface QuickExpense {
  id: string;
  name: string;
  amount: number;
  category: ExpenseCategory;
}

export interface SpendingEvent {
  type:
    | 'initial'
    | 'add'
    | 'remove'
    | 'undo'
    | 'budget_change'
    | 'extra_money'
    | 'reset_hp'
    | 'midnight_reset'
    | 'reset'
    | 'interview_saved'
    | 'profile_loaded'
    | 'character_changed';
  itemName?: string;
  amount?: number;
  category?: ExpenseCategory;
  debtCarried?: number;
}

export type AdvisorMood = 'happy' | 'worried' | 'dizzy';
export type ReactionAnimationKind = 'cheer' | 'recoil' | 'pop';

export interface AdvisorReaction {
  mood: AdvisorMood;
  statusLabel: string;
  message: string;
  tip: string;
  actionBadge?: string;
  animationKind: ReactionAnimationKind;
  hpDeltaText?: string;
  hpDeltaKind?: 'deduct' | 'restore';
}

export const DEFAULT_DAILY_BUDGET = 250;
export const DEFAULT_ALLOWANCE_CYCLE: AllowanceCycle = 'weekly';
export const DEFAULT_ALLOWANCE_AMOUNT = 1500;
export const DEFAULT_SAVING_GOAL_ITEM = 'Wireless Earbuds';
export const DEFAULT_TARGET_SAVINGS = 1200;

export const DEMO_NICKNAME_SUGGESTIONS = [
  'StudentDemo',
  'CampusSaver',
  'DormBuddy',
  'Commuter24',
];

export const SAMPLE_GOAL_SUGGESTIONS = [
  { item: 'Wireless Earbuds', target: 1200 },
  { item: 'Review Books', target: 850 },
  { item: 'Canvas Backpack', target: 1500 },
  { item: 'Emergency Fund', target: 1000 },
];

export const INITIAL_SAMPLE_EXPENSES: ExpenseItem[] = [
  {
    id: 'sample-1',
    name: 'Morning jeepney to campus',
    amount: 15,
    category: 'Pamasahe',
    time: '7:40 AM',
  },
  {
    id: 'sample-2',
    name: 'Canteen lunch (1 viand + rice)',
    amount: 60,
    category: 'Food',
    time: '12:15 PM',
  },
];

export const QUICK_EXPENSES: QuickExpense[] = [
  { id: 'q-jeep', name: 'Jeepney / Tricycle', amount: 15, category: 'Pamasahe' },
  { id: 'q-print', name: 'Photocopy / Print', amount: 20, category: 'Print' },
  { id: 'q-taho', name: 'Morning Taho / Pandesal', amount: 25, category: 'Food' },
  { id: 'q-snack', name: 'Street Food & Drink', amount: 35, category: 'Food' },
  { id: 'q-bind', name: 'Module Print & Bind', amount: 45, category: 'Print' },
  { id: 'q-load', name: 'Mobile Data Promo', amount: 50, category: 'Wants' },
  { id: 'q-siomai', name: 'Siomai Rice Meal', amount: 55, category: 'Food' },
  { id: 'q-coffee', name: 'Iced Coffee / Milk Tea', amount: 110, category: 'Wants' },
];

export const SAMPLE_WEEK_DAYS = [
  { day: 'Monday', spent: 210, budget: 250 },
  { day: 'Tuesday', spent: 265, budget: 250 },
  { day: 'Wednesday', spent: 190, budget: 250 },
  { day: 'Thursday', spent: 245, budget: 250 },
];

export interface CalendarExpenseRow {
  id: string;
  name: string;
  amount: number;
  category: ExpenseCategory;
  time?: string;
}

export interface CalendarDayColumn {
  id: string;
  dayLabel: string;
  dateLabel: string;
  isToday?: boolean;
  items: CalendarExpenseRow[];
}

export const SAMPLE_CALENDAR_BEFORE_TODAY: CalendarDayColumn[] = [
  {
    id: 'mon',
    dayLabel: 'Monday',
    dateLabel: 'Dec 7',
    items: [
      { id: 'mon-1', name: 'Morning jeepney', amount: 15, category: 'Pamasahe', time: '7:30 AM' },
      { id: 'mon-2', name: 'Tapsilog breakfast', amount: 65, category: 'Food', time: '8:15 AM' },
      { id: 'mon-3', name: 'Lab handout print', amount: 25, category: 'Print', time: '10:00 AM' },
      { id: 'mon-4', name: 'Afternoon snack', amount: 30, category: 'Food', time: '2:45 PM' },
      { id: 'mon-5', name: 'Milk tea share', amount: 60, category: 'Wants', time: '4:10 PM' },
      { id: 'mon-6', name: 'Jeepney home', amount: 15, category: 'Pamasahe', time: '5:30 PM' },
    ],
  },
  {
    id: 'tue',
    dayLabel: 'Tuesday',
    dateLabel: 'Dec 8',
    items: [
      { id: 'tue-1', name: 'Jeepney to campus', amount: 15, category: 'Pamasahe', time: '7:45 AM' },
      { id: 'tue-2', name: 'Siomai rice lunch', amount: 55, category: 'Food', time: '12:05 PM' },
      { id: 'tue-3', name: 'Reviewer photocopies', amount: 40, category: 'Print', time: '1:30 PM' },
      { id: 'tue-4', name: 'Iced coffee', amount: 110, category: 'Wants', time: '3:00 PM' },
      { id: 'tue-5', name: 'Banana cue', amount: 30, category: 'Food', time: '4:20 PM' },
      { id: 'tue-6', name: 'Evening tricycle', amount: 15, category: 'Pamasahe', time: '6:15 PM' },
    ],
  },
  {
    id: 'wed',
    dayLabel: 'Wednesday',
    dateLabel: 'Dec 9',
    items: [
      { id: 'wed-1', name: 'Morning jeepney', amount: 15, category: 'Pamasahe', time: '7:40 AM' },
      { id: 'wed-2', name: 'Canteen lunch', amount: 65, category: 'Food', time: '12:20 PM' },
      { id: 'wed-3', name: 'Folder & ballpen', amount: 15, category: 'Print', time: '1:45 PM' },
      { id: 'wed-4', name: 'Kwek-kwek & drink', amount: 40, category: 'Wants', time: '3:30 PM' },
      { id: 'wed-5', name: 'Dinner rice bowl', amount: 40, category: 'Food', time: '6:00 PM' },
      { id: 'wed-6', name: 'Jeepney home', amount: 15, category: 'Pamasahe', time: '7:00 PM' },
    ],
  },
  {
    id: 'thu',
    dayLabel: 'Thursday',
    dateLabel: 'Dec 10',
    items: [
      { id: 'thu-1', name: 'Morning jeepney', amount: 15, category: 'Pamasahe', time: '7:35 AM' },
      { id: 'thu-2', name: 'Sisig rice bowl', amount: 90, category: 'Food', time: '12:10 PM' },
      { id: 'thu-3', name: 'Thesis chapter print', amount: 50, category: 'Print', time: '2:15 PM' },
      { id: 'thu-4', name: 'Mobile data promo', amount: 60, category: 'Wants', time: '4:00 PM' },
      { id: 'thu-5', name: 'Late-night tricycle', amount: 30, category: 'Pamasahe', time: '7:30 PM' },
    ],
  },
];

export const SAMPLE_CALENDAR_WEEKEND: CalendarDayColumn[] = [
  {
    id: 'sat',
    dayLabel: 'Saturday',
    dateLabel: 'Dec 12',
    items: [
      { id: 'sat-1', name: 'Jeepney to library', amount: 15, category: 'Pamasahe', time: '9:30 AM' },
      { id: 'sat-2', name: 'Group project print', amount: 35, category: 'Print', time: '11:00 AM' },
      { id: 'sat-3', name: 'Lunch rice meal', amount: 75, category: 'Food', time: '12:40 PM' },
      { id: 'sat-4', name: 'Halo-halo treat', amount: 55, category: 'Wants', time: '3:15 PM' },
      { id: 'sat-5', name: 'Jeepney home', amount: 15, category: 'Pamasahe', time: '5:00 PM' },
    ],
  },
  {
    id: 'sun',
    dayLabel: 'Sunday',
    dateLabel: 'Dec 13',
    items: [
      { id: 'sun-1', name: 'Tricycle to church', amount: 20, category: 'Pamasahe', time: '8:30 AM' },
      { id: 'sun-2', name: 'Taho & pandesal', amount: 35, category: 'Food', time: '9:45 AM' },
      { id: 'sun-3', name: 'Index cards & marker', amount: 25, category: 'Print', time: '2:00 PM' },
      { id: 'sun-4', name: 'Movie snack', amount: 50, category: 'Wants', time: '4:30 PM' },
    ],
  },
];

export interface MonthlyDayBreakdown {
  day: number;
  byCategory: Record<ExpenseCategory, number>;
}

export const SAMPLE_DECEMBER_EARLY_DAYS: MonthlyDayBreakdown[] = [
  { day: 1, byCategory: { Food: 95, Pamasahe: 30, Print: 20, Wants: 45 } },
  { day: 2, byCategory: { Food: 110, Pamasahe: 30, Print: 35, Wants: 0 } },
  { day: 3, byCategory: { Food: 100, Pamasahe: 45, Print: 25, Wants: 115 } },
  { day: 4, byCategory: { Food: 85, Pamasahe: 30, Print: 15, Wants: 50 } },
  { day: 5, byCategory: { Food: 75, Pamasahe: 20, Print: 0, Wants: 65 } },
  { day: 6, byCategory: { Food: 60, Pamasahe: 20, Print: 10, Wants: 35 } },
];

export const TIPID_MOVES = [
  {
    title: 'Bring a reusable water bottle',
    detail: 'You save ₱25–₱45 every day by skipping bottled drinks at the campus canteen.',
    savings: 'Save: ₱150+ / week',
  },
  {
    title: 'Set aside commute fare first',
    detail: 'Keep your return trip pamasahe and a ₱20 printing buffer separate before buying snacks.',
    savings: 'Avoid getting stranded',
  },
  {
    title: 'Limit café drinks to treat days',
    detail: 'One ₱110 iced coffee costs as much as two full canteen lunches.',
    savings: 'Save: ₱90 / day',
  },
];

export const GROUP_MEMBER_PLACEHOLDERS = [
  {
    id: 'member-1',
    name: '[Group Member 1 Name]',
    role: 'Project Lead & UI Design',
    section: '[Course / Year & Section]',
    contribution: 'Planned the daily HP concept, layout structure, and user flow.',
  },
  {
    id: 'member-2',
    name: '[Group Member 2 Name]',
    role: 'Frontend Developer',
    section: '[Course / Year & Section]',
    contribution: 'Built the advisor hero, vertical HP bar, and expense controls.',
  },
  {
    id: 'member-3',
    name: '[Group Member 3 Name]',
    role: 'Calendar & Data Logic',
    section: '[Course / Year & Section]',
    contribution: 'Designed the color-coded expense calendar and sample budget dataset.',
  },
  {
    id: 'member-4',
    name: '[Group Member 4 Name]',
    role: 'Research & Testing',
    section: '[Course / Year & Section]',
    contribution: 'Gathered student allowance scenarios and verified readability.',
  },
];

export const HOW_TO_USE_STEPS = [
  {
    step: '01',
    title: 'Create a Local Account & Pick a Character',
    description:
      'Use any email and password to save your records locally on your device, choose from 5 buddy characters, and set your Daily Budget HP.',
  },
  {
    step: '02',
    title: 'Watch Your Buddy’s Reactions',
    description:
      'Your buddy stays happy at 50%+ HP, gets worried below 50%, and feels dizzy at 0 HP or in debt—reacting live in Tagalog.',
  },
  {
    step: '03',
    title: 'Use Quick Taps',
    description:
      'Tap any Quick Tap to log an expense, create custom quick taps, delete ones you do not need, add extra money, or reset HP.',
  },
  {
    step: '04',
    title: 'Review Your Expense Calendar',
    description:
      'Open the Calendar tab to inspect your color-coded spending across Food, Pamasahe, Print, and Wants, including live updates for today.',
  },
];

const STORAGE_PROFILES_KEY = 'baonbuddy_demo_profiles_v1';
const STORAGE_ACTIVE_ID_KEY = 'baonbuddy_active_profile_id_v1';
const STORAGE_QUICK_TAPS_KEY = 'baonbuddy_quick_taps_v1';
const STORAGE_GUEST_STATE_KEY = 'baonbuddy_guest_state_v1';

export interface GuestState {
  allowanceCycle: AllowanceCycle;
  allowanceAmount: number;
  savingGoalItem: string;
  targetSavings: number;
  dailyBudget: number;
  extraMoney: number;
  carriedDebt: number;
  pastDaysCleared: boolean;
  characterId: CharacterId;
  expenses: ExpenseItem[];
}

const CATEGORY_MIGRATION: Record<string, ExpenseCategory> = {
  Pagkain: 'Food',
  Pamasahe: 'Pamasahe',
  School: 'Print',
  'School/Print': 'Print',
  Print: 'Print',
  'Kape / Treats': 'Wants',
  'Load / Iba pa': 'Wants',
  Food: 'Food',
  Wants: 'Wants',
};

function normalizeExpenses(expenses: unknown): ExpenseItem[] {
  if (!Array.isArray(expenses)) return [];
  return expenses.map((item: any) => ({
    id: String(item.id ?? `exp-${Math.random()}`),
    name: String(item.name ?? 'Sample Expense'),
    amount: Number(item.amount) || 0,
    category: CATEGORY_MIGRATION[String(item.category)] ?? 'Food',
    time: String(item.time ?? '12:00 PM'),
  }));
}

function normalizeQuickTaps(quickTaps: unknown): QuickExpense[] | undefined {
  if (!Array.isArray(quickTaps)) return undefined;
  return quickTaps
    .map((item: any) => ({
      id: String(item.id ?? `qt-${Math.random()}`),
      name: String(item.name ?? 'Quick Tap'),
      amount: Math.round(Number(item.amount) || 0),
      category: CATEGORY_MIGRATION[String(item.category)] ?? 'Food',
    }))
    .filter((item) => item.name.trim().length > 0 && item.amount > 0);
}

function normalizeCharacterId(id: unknown): CharacterId {
  return getCharacterById(typeof id === 'string' ? id : undefined).id;
}

export function loadGuestState(): GuestState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_GUEST_STATE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    if (!p || typeof p !== 'object') return null;
    return {
      allowanceCycle: p.allowanceCycle === 'monthly' ? 'monthly' : 'weekly',
      allowanceAmount: Number(p.allowanceAmount) > 0 ? Number(p.allowanceAmount) : DEFAULT_ALLOWANCE_AMOUNT,
      savingGoalItem: String(p.savingGoalItem || DEFAULT_SAVING_GOAL_ITEM),
      targetSavings: Number(p.targetSavings) > 0 ? Number(p.targetSavings) : DEFAULT_TARGET_SAVINGS,
      dailyBudget: Number(p.dailyBudget) > 0 ? Number(p.dailyBudget) : DEFAULT_DAILY_BUDGET,
      extraMoney: Math.max(0, Number(p.extraMoney) || 0),
      carriedDebt: Math.max(0, Number(p.carriedDebt) || 0),
      pastDaysCleared: p.pastDaysCleared !== false,
      characterId: normalizeCharacterId(p.characterId),
      expenses: normalizeExpenses(p.expenses),
    };
  } catch {
    return null;
  }
}

export function saveGuestState(state: GuestState): void {
  try {
    window.localStorage.setItem(STORAGE_GUEST_STATE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage issues
  }
}

export function loadQuickTaps(): QuickExpense[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_QUICK_TAPS_KEY);
    if (!raw) return QUICK_EXPENSES;
    const parsed = JSON.parse(raw);
    const normalized = normalizeQuickTaps(parsed);
    return normalized ?? QUICK_EXPENSES;
  } catch {
    return QUICK_EXPENSES;
  }
}

export function saveQuickTaps(quickTaps: QuickExpense[]): void {
  try {
    window.localStorage.setItem(STORAGE_QUICK_TAPS_KEY, JSON.stringify(quickTaps));
  } catch {
    // Ignore storage issues
  }
}

export function loadDemoProfiles(): DemoUserProfile[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_PROFILES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((p: any) => ({
      ...p,
      email: typeof p.email === 'string' ? p.email : undefined,
      password: typeof p.password === 'string' ? p.password : undefined,
      characterId: normalizeCharacterId(p.characterId),
      extraMoney: Math.max(0, Number(p.extraMoney) || 0),
      carriedDebt: Math.max(0, Number(p.carriedDebt) || 0),
      expenses: normalizeExpenses(p.expenses),
      quickTaps: normalizeQuickTaps(p.quickTaps),
    }));
  } catch {
    return [];
  }
}

export function saveDemoProfiles(profiles: DemoUserProfile[]): void {
  try {
    window.localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(profiles));
  } catch {
    // Ignore storage quota issues in restricted browsing modes
  }
}

export function loadActiveProfileId(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_ACTIVE_ID_KEY);
  } catch {
    return null;
  }
}

export function saveActiveProfileId(id: string | null): void {
  try {
    if (id) {
      window.localStorage.setItem(STORAGE_ACTIVE_ID_KEY, id);
    } else {
      window.localStorage.removeItem(STORAGE_ACTIVE_ID_KEY);
    }
  } catch {
    // Ignore storage issues
  }
}

export const UNREALISTIC_EXPENSE_THRESHOLD = 5000;

export function isUnrealisticExpenseAmount(
  amount: number,
  dailyBudget?: number
): boolean {
  if (!Number.isFinite(amount) || amount <= 0) return false;
  if (amount >= UNREALISTIC_EXPENSE_THRESHOLD) return true;
  if (
    dailyBudget &&
    dailyBudget > 0 &&
    amount >= 2500 &&
    amount >= dailyBudget * 10
  ) {
    return true;
  }
  return false;
}

export function formatPeso(value: number): string {
  const abs = Math.abs(Math.round(value));
  const formatted = abs.toLocaleString('en-PH');
  return value < 0 ? `-₱${formatted}` : `₱${formatted}`;
}

function pickLine(lines: string[], key: number): string {
  return lines[Math.abs(key) % lines.length];
}

export function getAdvisorReaction(
  budget: number,
  totalSpent: number,
  event: SpendingEvent,
  context?: {
    nickname?: string;
    characterName?: string;
    savingGoalItem?: string;
    targetSavings?: number;
    reactionKey?: number;
  }
): AdvisorReaction {
  const hpDeltaText =
    event.type === 'add' && event.amount
      ? `-${formatPeso(event.amount)} HP`
      : (event.type === 'undo' ||
            event.type === 'remove' ||
            event.type === 'extra_money') &&
          event.amount
        ? `+${formatPeso(event.amount)} HP`
        : undefined;

  const hpDeltaKind: 'deduct' | 'restore' | undefined =
    event.type === 'add'
      ? 'deduct'
      : event.type === 'undo' ||
          event.type === 'remove' ||
          event.type === 'extra_money'
        ? 'restore'
        : undefined;

  const base = buildAdvisorReaction(budget, totalSpent, event, context);
  return {
    ...base,
    hpDeltaText,
    hpDeltaKind,
  };
}

function buildAdvisorReaction(
  budget: number,
  totalSpent: number,
  event: SpendingEvent,
  context?: {
    nickname?: string;
    characterName?: string;
    savingGoalItem?: string;
    targetSavings?: number;
    reactionKey?: number;
  }
): AdvisorReaction {
  const remaining = budget - totalSpent;
  const rawPercent = budget > 0 ? Math.round((remaining / budget) * 100) : 0;
  const hpPercent = Math.max(0, Math.min(100, rawPercent));
  const nameTag = context?.nickname ? `${context.nickname}` : 'bes';
  const advisorShort = context?.characterName || 'Kuya Buddy';
  const goalText = context?.savingGoalItem || DEFAULT_SAVING_GOAL_ITEM;
  const targetAmount = context?.targetSavings || DEFAULT_TARGET_SAVINGS;
  const vKey = context?.reactionKey ?? 0;

  // Mood strictly follows: >=50% happy, 1-49% worried, <=0% dizzy/fainting
  const mood: AdvisorMood =
    remaining <= 0 || hpPercent <= 0
      ? 'dizzy'
      : hpPercent < 50
        ? 'worried'
        : 'happy';

  if (event.type === 'character_changed') {
    const switchLines = [
      `Hey ${nameTag}! Si ${advisorShort} na ang bantay sa baon mo today—₱${remaining} (${hpPercent}% HP) ang budget natin!`,
      `Present si ${advisorShort}, ${nameTag}! Babantayan natin ang ₱${remaining} Daily HP para sa ${goalText}!`,
    ];
    return {
      mood,
      statusLabel:
        mood === 'dizzy'
          ? 'Nahihilo / Zero HP'
          : mood === 'worried'
            ? 'Kabado / Tipid mode'
            : `${advisorShort} Ready!`,
      message: pickLine(switchLines, vKey),
      tip: `Payo ni ${advisorShort}: Bawat piso na matitipid today ay dagdag sa ${goalText}.`,
      actionBadge: `${advisorShort} Joined`,
      animationKind: 'cheer',
    };
  }

  if (event.type === 'undo') {
    const undoneAmount = event.amount ?? 0;
    const undoneName = event.itemName ?? 'last entry';
    if (mood === 'dizzy') {
      return {
        mood,
        statusLabel: 'Nahihilo pa rin / Kulang pa',
        message: `Na-undo ang ${undoneName} (+₱${undoneAmount} HP)! Pero kulang pa rin ang balance—₱${remaining} pa tayo, ${nameTag}!`,
        tip: `Payo ni ${advisorShort}: Mag-Add Extra Money o bawasan pa ang ibang gastos para makabawi.`,
        actionBadge: `+₱${undoneAmount} Undone`,
        animationKind: 'cheer',
      };
    }
    if (mood === 'worried') {
      return {
        mood,
        statusLabel: 'Nabawi / Tipid pa rin',
        message: `Hoo, buti na-undo ang ${undoneName} (+₱${undoneAmount} HP)! Umakyat na sa ₱${remaining} (${hpPercent}% HP), pero tipid pa rin today!`,
        tip: `Payo ni ${advisorShort}: Ingat sa pag-tap at itabi ang ₱${remaining} para sa pamasahe at ${goalText}.`,
        actionBadge: `+₱${undoneAmount} Undone`,
        animationKind: 'cheer',
      };
    }
    const undoHappyLines = [
      `Na-undo na ang ${undoneName}, ${nameTag}! Balik agad ang +₱${undoneAmount} sa HP mo—₱${remaining} (${hpPercent}% HP) na ulit!`,
      `Whew! Nabawi ang ₱${undoneAmount} mula sa ${undoneName}! Ligtas ulit ang ₱${remaining} balance natin!`,
    ];
    return {
      mood: 'happy',
      statusLabel: 'Na-undo · Safe ang HP',
      message: pickLine(undoHappyLines, vKey),
      tip: `Payo ni ${advisorShort}: Walang nasayang na baon! Safe ang ipon para sa ${goalText}.`,
      actionBadge: `+₱${undoneAmount} Undone`,
      animationKind: 'cheer',
    };
  }

  if (event.type === 'extra_money' && event.amount) {
    const lines = [
      `Ayun oh, ${nameTag}! May dagdag na ₱${event.amount}—nabuhayan ulit ako! ₱${remaining} na ang HP natin!`,
      `Salamat sa dagdag-puhunan na ₱${event.amount}! Umangat na sa ₱${remaining} (${hpPercent}% HP) ang budget mo!`,
      `Boom! May extra ₱${event.amount} sa pitaka! Huwag lang ubusin agad sa budol para safe hanggang uwian!`,
      `Lakas maka-good vibes ng ₱${event.amount} bonus! May ₱${remaining} ka na ulit na puwedeng pang-ipon!`,
    ];
    return {
      mood,
      statusLabel:
        mood === 'dizzy'
          ? 'Nahihilo pa rin / Kulang pa'
          : mood === 'worried'
            ? 'May dagdag, pero tipid pa'
            : 'Buhay na buhay ang HP!',
      message: pickLine(lines, vKey),
      tip: `Payo ni ${advisorShort}: Itabi ang sobra mula sa ₱${event.amount} para mas mabilis mabili ang ${goalText}.`,
      actionBadge: `+₱${event.amount} Extra`,
      animationKind: 'cheer',
    };
  }

  if (event.type === 'midnight_reset') {
    const debt = event.debtCarried ?? 0;
    if (debt > 0) {
      return {
        mood,
        statusLabel:
          mood === 'dizzy'
            ? '12:00 AM · Kulang pa rin dahil sa utang'
            : mood === 'worried'
              ? '12:00 AM · Nabawasan ng HP Debt'
              : '12:00 AM · May bawas na HP Debt',
        message: `Alas-dose na ng hatinggabi, ${nameTag}! Nag-reset ang araw, pero binawas ang ₱${debt} HP Debt kahapon—₱${remaining} na lang ang starting Daily HP mo today!`,
        tip: `Payo ni ${advisorShort}: Dahil may ₱${debt} utang kahapon, tipid-tipid muna today para makabawi at hindi ma-zero ulit.`,
        actionBadge: `12:00 AM · -₱${debt} Debt`,
        animationKind: 'recoil',
      };
    }

    return {
      mood: 'happy',
      statusLabel: '12:00 AM · Full 100% HP',
      message: `Alas-dose na, ${nameTag}! Walang HP Debt kahapon—kaya full ₱${remaining} (100%) ang Daily HP mo para sa bagong araw!`,
      tip: `Payo ni ${advisorShort}: Magandang simula! Panatilihing zero ang HP Debt para tuloy ang ipon sa ${goalText}.`,
      actionBadge: '12:00 AM Reset',
      animationKind: 'cheer',
    };
  }

  if (event.type === 'reset_hp') {
    const lines = [
      `Fresh start ulit, ${nameTag}! Balik 100% ang Daily HP natin sa ₱${budget}—laban ulit sa tipid challenge!`,
      `Ayan, na-restore na sa ₱${budget} ang budget mo! Simulan natin nang wais ang araw!`,
      `Refresh na refresh ang pitaka! Full ₱${budget} HP tayo ngayon—iwas muna sa impulse buy!`,
    ];
    return {
      mood: 'happy',
      statusLabel: 'Balik 100% ang HP',
      message: pickLine(lines, vKey),
      tip: `Payo ni ${advisorShort}: Bantayan bawat gastos today para hindi mapurnada ang ${goalText} goal mo.`,
      actionBadge: '100% HP Restored',
      animationKind: 'cheer',
    };
  }

  if (event.type === 'interview_saved') {
    const lines = [
      `Welcome, ${nameTag}! Naka-upload na ang ₱${budget} daily budget mo—ready na tayo today!`,
      `Ayos, ${nameTag}! Ready na ang ₱${budget} Daily HP mo para bantayan ang ipon mo sa ${goalText} (₱${targetAmount.toLocaleString('en-PH')})!`,
      `Naka-set na ang ₱${budget} na baon today, ${nameTag}! Gawin nating matibay ang pitaka hanggang uwian!`,
    ];
    return {
      mood,
      statusLabel: 'Uploaded ang Daily HP',
      message: pickLine(lines, vKey),
      tip: `Payo ni ${advisorShort}: Bawat matitipid mo sa ₱${budget} today ay dagdag sa ipon para sa ${goalText}.`,
      actionBadge: `₱${budget} Goal Set`,
      animationKind: 'cheer',
    };
  }

  if (event.type === 'profile_loaded') {
    return {
      mood,
      statusLabel:
        remaining <= 0
          ? 'Nahihilo / Zero HP'
          : hpPercent < 50
            ? 'Kabado / Tipid mode'
            : 'Safe pa ang baon',
      message: `Welcome back, ${nameTag}! Na-load na ang profile mo—₱${remaining} ang natitirang balance sa ₱${budget} budget.`,
      tip: `Payo ni ${advisorShort}: Tingnan ang expenses list o mag-upload ng bagong daily budget kung kailangan.`,
      actionBadge: 'Saved Record Loaded',
      animationKind: 'pop',
    };
  }

  // IN DEBT (remaining < 0) -> DIZZY / FAINTING
  if (remaining < 0) {
    const overBy = Math.abs(remaining);
    const spendBadge = event.amount ? `-₱${event.amount} · Over Budget` : 'Over Budget';
    if (event.category === 'Food') {
      const foodDebtLines = [
        `Sobrang gastos mo sa kain! Lagpas na ng ₱${overBy} sa budget—nahihilo na ako, ${nameTag}!`,
        `Anak ng tokwa, kain na naman?! Baon na tayo sa utang ng ₱${overBy}—mahihimatay na ako sa bill!`,
        `Busog nga ang tiyan sa ${event.itemName ?? 'pagkain'}, pero ₱${overBy} na ang utang natin! Umiikot na ang paningin ko!`,
      ];
      return {
        mood: 'dizzy',
        statusLabel: 'Nahihilo / Baon sa utang',
        message: pickLine(foodDebtLines, vKey),
        tip: `Payo ni ${advisorShort}: Tigil muna sa kain sa labas at bawasan ang gastos bukas para makabawi sa utang!`,
        actionBadge: spendBadge,
        animationKind: 'recoil',
      };
    }

    if (event.category === 'Wants') {
      const wantsDebtLines = [
        `Anak ng tokwa, ang gastos mo today! Napunta sa wants kaya negative ₱${overBy} na tayo—nahihilo na ako!`,
        `Aray ko po, budol pa more! Baon na sa utang ng ₱${overBy} dahil sa ${event.itemName ?? 'wants'}!`,
        `Susmaryosep! Umiikot na ang mundo ko—₱${overBy} na ang utang mo dahil sa impulse buy!`,
      ];
      return {
        mood: 'dizzy',
        statusLabel: 'Nahihilo / Baon sa utang',
        message: pickLine(wantsDebtLines, vKey),
        tip: `Payo ni ${advisorShort}: Mag-Undo Last Entry o mag-Add Extra Money para hindi masira ang ipon sa ${goalText}.`,
        actionBadge: spendBadge,
        animationKind: 'recoil',
      };
    }

    const generalDebtLines = [
      `Anak ng tokwa, ang gastos mo today! Baon na sa utang ng ₱${overBy} ang budget mo—nahihilo na ako!`,
      `Tulong! Negative ₱${overBy} na ang balance mo—kinakain na natin ang baon para bukas!`,
      `Susmaryosep, ${nameTag}! Bagsak na ang HP ko—₱${overBy} over budget na tayo today!`,
      `Mahihimatay na si ${advisorShort}! Lagpas na ng ₱${overBy} ang nagastos mo sa ₱${budget} daily limit!`,
    ];
    return {
      mood: 'dizzy',
      statusLabel: 'Nahihilo / Baon sa utang',
      message: pickLine(generalDebtLines, vKey),
      tip: `Payo ni ${advisorShort}: Pindutin ang Undo Last Entry kung nagkamali ng tap o mag-Reset HP kung magsisimula ka ulit.`,
      actionBadge: spendBadge,
      animationKind: 'recoil',
    };
  }

  // AT ZERO HP (remaining === 0) -> DIZZY / FAINTING
  if (remaining === 0) {
    const zeroLines = [
      `Anak ng tokwa, zero HP na tayo! Ubos na ubos ang ₱${budget} mo—nahihilo na ako!`,
      `Flatline na ang Daily HP, ${nameTag}! Saktong ₱0 na ang natira sa pitaka—huwag nang gagastos!`,
      `Aray ko po, wala nang laman ang wallet! Umiikot na ang paningin ko sa pagod ng pagba-budget!`,
      `Bagsak na ang HP ko sa zero! Tiis-tiis na lang hanggang makauwi sa bahay, bes!`,
    ];
    return {
      mood: 'dizzy',
      statusLabel: 'Nahihilo / Zero HP',
      message: pickLine(zeroLines, vKey),
      tip: `Payo ni ${advisorShort}: Zero na ang baon today—water therapy muna at iwasan ang anumang gastos!`,
      actionBadge: event.amount ? `-₱${event.amount} · Zero HP` : 'Zero HP',
      animationKind: 'recoil',
    };
  }

  // WORRIED (1% to 49%, strictly below 50%)
  if (hpPercent < 50) {
    if (event.type === 'add') {
      const spendBadge = event.amount ? `-₱${event.amount} Logged` : undefined;
      if (event.category === 'Food') {
        const foodWorriedLines = [
          `Sobrang gastos mo sa kain! ₱${remaining} na lang ang natitira sa baon mo today!`,
          `Huy ${nameTag}, kain na naman?! Bumababa na sa ${hpPercent}% ang HP—₱${remaining} na lang natira!`,
          `Naku po, malaki ang bawas ng ${event.itemName ?? 'pagkain'} (₱${event.amount})! Tipid na sa meryenda mamaya!`,
          `Busog ka nga ngayon, pero kinakabahan na ako sa ₱${remaining} na natitira hanggang uwian!`,
        ];
        return {
          mood: 'worried',
          statusLabel: 'Kabado / Below 50% HP',
          message: pickLine(foodWorriedLines, vKey),
          tip: `Payo ni ${advisorShort}: Mag-tubig muna sa tumbler at itabi ang ₱${remaining} para sa pamasahe pauwi.`,
          actionBadge: spendBadge,
          animationKind: 'recoil',
        };
      }

      if (event.category === 'Wants') {
        const wantsWorriedLines = [
          `Anak ng tokwa, ang gastos mo today! ₱${remaining} na lang natira dahil sa ${event.itemName ?? 'wants'}!`,
          `Grabe ang budol sa ${event.itemName ?? 'wants'} (₱${event.amount})! Below 50% HP na tayo—₱${remaining} na lang!`,
          `Nako bes, puro wants ang bawas! Baka kulangin ang ₱${remaining} mo sa pamasahe at dinner!`,
          `Hala ka! Isang bili pa ng treats, mahihilo na ako—₱${remaining} na lang ang natitira!`,
        ];
        return {
          mood: 'worried',
          statusLabel: 'Kabado / Below 50% HP',
          message: pickLine(wantsWorriedLines, vKey),
          tip: `Payo ni ${advisorShort}: Iwasan muna ang iced coffee at wants para abot pa sa ${goalText} ang ipon mo.`,
          actionBadge: spendBadge,
          animationKind: 'recoil',
        };
      }

      if (event.category === 'Pamasahe') {
        const fareWorriedLines = [
          `Ingat sa biyahe, ${nameTag}! ₱${remaining} na lang ang HP natin—itabi agad ang pamasahe pauwi!`,
          `Okay lang ang ₱${event.amount} sa pamasahe, pero ₱${remaining} na lang natira—hinay-hinay na sa gastos!`,
          `Below 50% na ang HP mo after mag-pamasahe! Huwag nang dumaan sa milk tea shop mamaya!`,
        ];
        return {
          mood: 'worried',
          statusLabel: 'Kabado / Below 50% HP',
          message: pickLine(fareWorriedLines, vKey),
          tip: `Payo ni ${advisorShort}: Siguraduhing may nakatabing barya para sa jeep o tricycle pauwi.`,
          actionBadge: spendBadge,
          animationKind: 'recoil',
        };
      }

      if (event.category === 'Print') {
        const schoolWorriedLines = [
          `Para sa acads ang ₱${event.amount}, pero kinakabahan na ako—₱${remaining} na lang ang natitira!`,
          `Print pa more! Mabigat sa bulsa ang school requirements—₱${remaining} (${hpPercent}% HP) na lang ang kailangan pagkasyahin!`,
          `Okay lang gumastos sa ${event.itemName ?? 'print'}, pero tipid mode na tayo sa natitirang ₱${remaining}!`,
        ];
        return {
          mood: 'worried',
          statusLabel: 'Kabado / Below 50% HP',
          message: pickLine(schoolWorriedLines, vKey),
          tip: `Payo ni ${advisorShort}: Dahil napagastos sa print, iwas muna sa extra snacks ngayong hapon.`,
          actionBadge: spendBadge,
          animationKind: 'recoil',
        };
      }
    }

    if (event.type === 'remove' && event.itemName) {
      return {
        mood: 'worried',
        statusLabel: 'Kabado / Below 50% HP',
        message: `Buti na lang binawi mo ang ₱${event.amount} mula sa ${event.itemName}! ₱${remaining} na ulit, pero below 50% HP pa rin tayo.`,
        tip: `Payo ni ${advisorShort}: Konting tipid pa para umangat ulit at maprotektahan ang ${goalText}.`,
        actionBadge: event.amount ? `+₱${event.amount} Removed` : 'Removed',
        animationKind: 'cheer',
      };
    }

    const generalWorriedLines = [
      `Kinakabahan na ako, ${nameTag}—₱${remaining} (${hpPercent}% HP) na lang ang natitira sa baon mo!`,
      `Nasa below 50% HP na tayo! Ingatan bawat piso sa natitirang ₱${remaining} hanggang uwian!`,
      `Teka lang bes, manipis na ang pitaka—₱${remaining} na lang ang puwedeng gastusin today!`,
    ];
    return {
      mood: 'worried',
      statusLabel: 'Kabado / Below 50% HP',
      message: pickLine(generalWorriedLines, vKey),
      tip: `Payo ni ${advisorShort}: Mag-tipid mode na para hindi umabot sa zero HP at mapatuloy ang ipon sa ${goalText}.`,
      animationKind: 'pop',
    };
  }

  // HAPPY (>= 50% HP)
  if (event.type === 'add' && event.itemName) {
    const happySpendLines = [
      `Swabe lang, ${nameTag}! Kahit gumastos ng ₱${event.amount} sa ${event.itemName}, may ₱${remaining} (${hpPercent}% HP) ka pa!`,
      `Gastos noted: ${event.itemName} (₱${event.amount}). Chill pa ako—safe na safe pa ang ₱${remaining} mo!`,
      `Ayos ang diskarte! ₱${remaining} pa ang natitira matapos ang ${event.itemName}—tuloy ang good budget vibes!`,
      `Walang kaba! May ₱${remaining} ka pang balance sa ₱${budget} budget—may pang-ipon pa sa ${goalText}!`,
    ];
    return {
      mood: 'happy',
      statusLabel: 'Masaya / Safe ang HP',
      message: pickLine(happySpendLines, vKey),
      tip: `Payo ni ${advisorShort}: Panatilihing mataas ang HP para may maihulog ka para sa ${goalText} mamaya.`,
      actionBadge: event.amount ? `-₱${event.amount} Logged` : 'Logged',
      animationKind: 'recoil',
    };
  }

  if (event.type === 'remove' && event.itemName) {
    const removeHappyLines = [
      `Nice move! Nabawi natin ang ₱${event.amount} mula sa ${event.itemName}—umangat sa ₱${remaining} ang HP mo!`,
      `Wais! Naibalik ang ₱${event.amount} sa pitaka—masaya na ulit si ${advisorShort} sa ₱${remaining} balance!`,
    ];
    return {
      mood: 'happy',
      statusLabel: 'Masaya / Safe ang HP',
      message: pickLine(removeHappyLines, vKey),
      tip: `Payo ni ${advisorShort}: Malaking tulong ang ₱${event.amount} na natipid para sa ${goalText}.`,
      actionBadge: event.amount ? `+₱${event.amount} Removed` : 'Removed',
      animationKind: 'cheer',
    };
  }

  if (event.type === 'reset') {
    return {
      mood: 'happy',
      statusLabel: 'Masaya / Sample Ready',
      message: `Fresh sample day loaded, ${nameTag}! May ₱${remaining} (${hpPercent}% HP) ka pang baon—subukan gumastos sa ibaba!`,
      tip: `Payo ni ${advisorShort}: Pindutin ang Quick Taps para makita ang reaction ko.`,
      actionBadge: 'Ready',
      animationKind: 'pop',
    };
  }

  const defaultHappyLines = [
    `Ayos ang baon mo today, ${nameTag}! May ₱${remaining} (${hpPercent}% HP) ka pang natitira sa ₱${budget} budget!`,
    `Pak! Ganyan ang wais na estudyante—mataas pa ang HP at maluwag pa ang ₱${remaining} sa pitaka!`,
    `Safe na safe pa tayo, ${nameTag}! May ₱${remaining} ka pang balance—tuloy ang ipon para sa ${goalText}!`,
  ];
  return {
    mood: 'happy',
    statusLabel: 'Masaya / Safe ang HP',
    message: pickLine(defaultHappyLines, vKey),
    tip: `Payo ni ${advisorShort}: Kung may matirang ₱40+ mamayang uwian, itabi agad para sa ${goalText} (₱${targetAmount.toLocaleString('en-PH')}).`,
    animationKind: 'pop',
  };
}
