import React, { useEffect, useState } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  LogIn,
  LogOut,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  BUDDY_CHARACTERS,
  CharacterId,
  DemoUserProfile,
  formatPeso,
  getCharacterById,
} from '../data/sampleBudget';

export type AccountModalTab = 'login' | 'create' | 'characters';

interface DemoLoginModalProps {
  isOpen: boolean;
  initialTab?: AccountModalTab;
  profiles: DemoUserProfile[];
  activeProfile: DemoUserProfile | null;
  activeCharacterId: CharacterId;
  onClose: () => void;
  onCreateAccount: (payload: {
    email: string;
    password: string;
    nickname: string;
    characterId: CharacterId;
  }) => { ok: boolean; error?: string };
  onLoginAccount: (
    email: string,
    password: string
  ) => { ok: boolean; error?: string; notFound?: boolean };
  onSelectDemoUser: (profileId: string) => void;
  onSelectCharacter: (characterId: CharacterId) => void;
  onLogout: () => void;
}

export const DemoLoginModal: React.FC<DemoLoginModalProps> = ({
  isOpen,
  initialTab = 'login',
  profiles,
  activeProfile,
  activeCharacterId,
  onClose,
  onCreateAccount,
  onLoginAccount,
  onSelectDemoUser,
  onSelectCharacter,
  onLogout,
}) => {
  const [tab, setTab] = useState<AccountModalTab>(initialTab);

  // Log In state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [loginEmailError, setLoginEmailError] = useState('');
  const [loginPwError, setLoginPwError] = useState('');
  const [loginGeneralError, setLoginGeneralError] = useState('');
  const [offerCreateFromLogin, setOfferCreateFromLogin] = useState(false);

  // Create Account state
  const [createEmail, setCreateEmail] = useState('');
  const [createPassword, setCreatePassword] = useState('');
  const [createNickname, setCreateNickname] = useState('');
  const [selectedCharacterId, setSelectedCharacterId] =
    useState<CharacterId>(activeCharacterId);
  const [showCreatePw, setShowCreatePw] = useState(false);
  const [createEmailError, setCreateEmailError] = useState('');
  const [createPwError, setCreatePwError] = useState('');
  const [createGeneralError, setCreateGeneralError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setSelectedCharacterId(activeCharacterId);
      setLoginEmailError('');
      setLoginPwError('');
      setLoginGeneralError('');
      setOfferCreateFromLogin(false);
      setCreateEmailError('');
      setCreatePwError('');
      setCreateGeneralError('');
    }
  }, [isOpen, initialTab, activeCharacterId]);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedEmail = loginEmail.trim();
    const cleanedPw = loginPassword;

    let hasErr = false;
    if (!cleanedEmail) {
      setLoginEmailError('Email cannot be blank — huwag iwanang blangko.');
      hasErr = true;
    } else {
      setLoginEmailError('');
    }

    if (!cleanedPw.trim()) {
      setLoginPwError('Password cannot be blank — huwag iwanang blangko.');
      hasErr = true;
    } else {
      setLoginPwError('');
    }

    if (hasErr) return;

    const result = onLoginAccount(cleanedEmail, cleanedPw);
    if (!result.ok) {
      setLoginGeneralError(result.error ?? 'Could not log in.');
      setOfferCreateFromLogin(Boolean(result.notFound));
      return;
    }

    setLoginEmail('');
    setLoginPassword('');
    setLoginGeneralError('');
    setOfferCreateFromLogin(false);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedEmail = createEmail.trim();
    const cleanedPw = createPassword;
    const derivedName =
      createNickname.trim() ||
      cleanedEmail.split('@')[0]?.trim() ||
      cleanedEmail;

    let hasErr = false;
    if (!cleanedEmail) {
      setCreateEmailError('Email cannot be blank — huwag iwanang blangko.');
      hasErr = true;
    } else {
      setCreateEmailError('');
    }

    if (!cleanedPw.trim()) {
      setCreatePwError('Password cannot be blank — huwag iwanang blangko.');
      hasErr = true;
    } else {
      setCreatePwError('');
    }

    if (hasErr) return;

    const result = onCreateAccount({
      email: cleanedEmail,
      password: cleanedPw,
      nickname: derivedName.slice(0, 24),
      characterId: selectedCharacterId,
    });

    if (!result.ok) {
      setCreateGeneralError(result.error ?? 'Could not create account.');
      return;
    }

    setCreateEmail('');
    setCreatePassword('');
    setCreateNickname('');
    setCreateGeneralError('');
  };

  const activeChar = getCharacterById(activeCharacterId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
    >
      <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white border border-slate-200 rounded-3xl p-4 sm:p-7 shadow-xl text-slate-900">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="account-modal-title"
              className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900"
            >
              Account &amp; Characters
            </h2>
            <p className="mt-1 text-sm sm:text-base font-medium text-slate-700">
              Saved locally on your browser. Any email and password works.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Account pop-up"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-300 text-slate-900 hover:bg-slate-100 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Active Account Banner */}
        {activeProfile && (
          <div className="mt-4 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={activeChar.portraits.happy}
                alt={activeChar.name}
                className="w-11 h-11 rounded-xl border border-blue-300 bg-white object-cover shrink-0"
              />
              <div className="min-w-0">
                <p className="text-base font-display font-bold text-slate-900 truncate">
                  Signed in as {activeProfile.nickname}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-700 truncate">
                  {activeProfile.email || 'Local account'} · {activeChar.name}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold text-slate-900 inline-flex items-center gap-1.5 hover:bg-red-50 hover:text-red-800 hover:border-red-300 transition-colors"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Log Out</span>
            </button>
          </div>
        )}

        {/* Segmented Tabs: Log In | Create Account | 5 Characters */}
        <div
          role="tablist"
          aria-label="Account options"
          className="mt-4 grid grid-cols-3 gap-1.5 p-1.5 bg-[#F7F8FA] border border-slate-200 rounded-2xl"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'login'}
            onClick={() => {
              setTab('login');
              setLoginGeneralError('');
              setOfferCreateFromLogin(false);
            }}
            className={`min-h-[46px] px-2 sm:px-3 py-2 rounded-xl text-sm sm:text-base font-bold transition-colors ${
              tab === 'login'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-800 hover:bg-white'
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'create'}
            onClick={() => {
              setTab('create');
              setCreateGeneralError('');
            }}
            className={`min-h-[46px] px-2 sm:px-3 py-2 rounded-xl text-sm sm:text-base font-bold transition-colors ${
              tab === 'create'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-800 hover:bg-white'
            }`}
          >
            Create Account
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'characters'}
            onClick={() => setTab('characters')}
            className={`min-h-[46px] px-2 sm:px-3 py-2 rounded-xl text-sm sm:text-base font-bold transition-colors ${
              tab === 'characters'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-800 hover:bg-white'
            }`}
          >
            5 Characters
          </button>
        </div>

        {/* TAB 1: LOG IN */}
        {tab === 'login' && (
          <form
            onSubmit={handleLoginSubmit}
            className="mt-5 flex flex-col gap-4"
            noValidate
          >
            <div>
              <label
                htmlFor="login-email-input"
                className="block text-sm sm:text-base font-bold text-slate-900 mb-1.5"
              >
                Email
              </label>
              <input
                id="login-email-input"
                type="text"
                autoComplete="username"
                required
                aria-invalid={Boolean(loginEmailError)}
                value={loginEmail}
                onChange={(e) => {
                  setLoginEmail(e.target.value);
                  if (loginEmailError) setLoginEmailError('');
                  if (loginGeneralError) setLoginGeneralError('');
                  setOfferCreateFromLogin(false);
                }}
                placeholder="any@email.com"
                className={`w-full min-h-[48px] rounded-xl border bg-white px-4 py-2.5 text-base font-semibold text-slate-900 placeholder:text-slate-500 focus:outline-none ${
                  loginEmailError
                    ? 'border-red-600 focus:border-red-700'
                    : 'border-slate-400 focus:border-slate-900'
                }`}
              />
              {loginEmailError && (
                <p role="alert" className="mt-1.5 text-sm font-bold text-red-700">
                  {loginEmailError}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="login-password-input"
                className="block text-sm sm:text-base font-bold text-slate-900 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password-input"
                  type={showLoginPw ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  aria-invalid={Boolean(loginPwError)}
                  value={loginPassword}
                  onChange={(e) => {
                    setLoginPassword(e.target.value);
                    if (loginPwError) setLoginPwError('');
                    if (loginGeneralError) setLoginGeneralError('');
                  }}
                  placeholder="Enter your password"
                  className={`w-full min-h-[48px] rounded-xl border bg-white pl-4 pr-12 py-2.5 text-base font-semibold text-slate-900 placeholder:text-slate-500 focus:outline-none ${
                    loginPwError
                      ? 'border-red-600 focus:border-red-700'
                      : 'border-slate-400 focus:border-slate-900'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPw((prev) => !prev)}
                  aria-label={showLoginPw ? 'Hide password' : 'Show password'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100"
                >
                  {showLoginPw ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {loginPwError && (
                <p role="alert" className="mt-1.5 text-sm font-bold text-red-700">
                  {loginPwError}
                </p>
              )}
            </div>

            {loginGeneralError && (
              <div
                role="alert"
                className="rounded-xl border border-red-300 bg-red-50 p-3 flex flex-wrap items-center justify-between gap-2"
              >
                <p className="text-sm font-bold text-red-800">
                  {loginGeneralError}
                </p>
                {offerCreateFromLogin && (
                  <button
                    type="button"
                    onClick={() => {
                      setCreateEmail(loginEmail.trim());
                      setCreatePassword(loginPassword);
                      setTab('create');
                      setLoginGeneralError('');
                      setOfferCreateFromLogin(false);
                    }}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs sm:text-sm font-bold hover:bg-slate-800"
                  >
                    Create Account Instead
                  </button>
                )}
              </div>
            )}

            <button
              type="submit"
              className="w-full min-h-[52px] px-6 py-3 rounded-xl bg-blue-700 text-white text-base sm:text-lg font-bold inline-flex items-center justify-center gap-2 hover:bg-blue-800 active:scale-[0.99] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <LogIn className="w-5 h-5" aria-hidden="true" />
              <span>Log In &amp; Load Saved Records</span>
            </button>
          </form>
        )}

        {/* TAB 2: CREATE ACCOUNT (with 5-Character Picker) */}
        {tab === 'create' && (
          <form
            onSubmit={handleCreateSubmit}
            className="mt-5 flex flex-col gap-4"
            noValidate
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="create-email-input"
                  className="block text-sm sm:text-base font-bold text-slate-900 mb-1.5"
                >
                  Email (any email works)
                </label>
                <input
                  id="create-email-input"
                  type="text"
                  autoComplete="email"
                  required
                  aria-invalid={Boolean(createEmailError)}
                  value={createEmail}
                  onChange={(e) => {
                    setCreateEmail(e.target.value);
                    if (createEmailError) setCreateEmailError('');
                    if (createGeneralError) setCreateGeneralError('');
                  }}
                  placeholder="student@campus"
                  className={`w-full min-h-[48px] rounded-xl border bg-white px-3.5 py-2.5 text-base font-semibold text-slate-900 placeholder:text-slate-500 focus:outline-none ${
                    createEmailError
                      ? 'border-red-600 focus:border-red-700'
                      : 'border-slate-400 focus:border-slate-900'
                  }`}
                />
                {createEmailError && (
                  <p role="alert" className="mt-1.5 text-sm font-bold text-red-700">
                    {createEmailError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="create-password-input"
                  className="block text-sm sm:text-base font-bold text-slate-900 mb-1.5"
                >
                  Password (any password works)
                </label>
                <div className="relative">
                  <input
                    id="create-password-input"
                    type={showCreatePw ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    aria-invalid={Boolean(createPwError)}
                    value={createPassword}
                    onChange={(e) => {
                      setCreatePassword(e.target.value);
                      if (createPwError) setCreatePwError('');
                      if (createGeneralError) setCreateGeneralError('');
                    }}
                    placeholder="Choose any password"
                    className={`w-full min-h-[48px] rounded-xl border bg-white pl-3.5 pr-12 py-2.5 text-base font-semibold text-slate-900 placeholder:text-slate-500 focus:outline-none ${
                      createPwError
                        ? 'border-red-600 focus:border-red-700'
                        : 'border-slate-400 focus:border-slate-900'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowCreatePw((prev) => !prev)}
                    aria-label={showCreatePw ? 'Hide password' : 'Show password'}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100"
                  >
                    {showCreatePw ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {createPwError && (
                  <p role="alert" className="mt-1.5 text-sm font-bold text-red-700">
                    {createPwError}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="create-nickname-input"
                className="block text-sm sm:text-base font-bold text-slate-900 mb-1.5"
              >
                Display Name (Optional)
              </label>
              <input
                id="create-nickname-input"
                type="text"
                value={createNickname}
                onChange={(e) => setCreateNickname(e.target.value)}
                placeholder="e.g. Alex (defaults to email name)"
                maxLength={24}
                className="w-full min-h-[48px] rounded-xl border border-slate-400 bg-white px-3.5 py-2.5 text-base font-semibold text-slate-900 placeholder:text-slate-500 focus:border-slate-900 focus:outline-none"
              />
            </div>

            {/* Choose 1 of 5 Characters */}
            <div>
              <p className="text-sm sm:text-base font-bold text-slate-900 mb-2">
                Choose Your Character (5 available)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {BUDDY_CHARACTERS.map((char) => {
                  const isSelected = selectedCharacterId === char.id;
                  return (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => setSelectedCharacterId(char.id)}
                      aria-pressed={isSelected}
                      className={`relative rounded-2xl border-2 p-2.5 flex flex-col items-center text-center transition-colors ${
                        isSelected
                          ? 'border-blue-700 bg-blue-50/70'
                          : 'border-slate-200 bg-[#F7F8FA] hover:border-slate-400'
                      }`}
                    >
                      {isSelected && (
                        <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-blue-700 text-white inline-flex items-center justify-center">
                          <Check className="w-3 h-3" aria-hidden="true" />
                        </span>
                      )}
                      <img
                        src={char.portraits.happy}
                        alt={char.name}
                        className="w-16 h-16 rounded-xl bg-white border border-slate-200 object-contain"
                      />
                      <span className="mt-1.5 text-xs sm:text-sm font-display font-bold text-slate-900 leading-tight">
                        {char.name}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-700">
                        {char.role}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {createGeneralError && (
              <p role="alert" className="text-sm font-bold text-red-700">
                {createGeneralError}
              </p>
            )}

            <button
              type="submit"
              className="w-full min-h-[52px] px-6 py-3 rounded-xl bg-blue-700 text-white text-base sm:text-lg font-bold inline-flex items-center justify-center gap-2 hover:bg-blue-800 active:scale-[0.99] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <UserPlus className="w-5 h-5" aria-hidden="true" />
              <span>Create Account &amp; Start Saving</span>
            </button>
          </form>
        )}

        {/* TAB 3: CHOOSE FROM 5 CHARACTERS */}
        {tab === 'characters' && (
          <div className="mt-5 flex flex-col gap-3">
            <p className="text-sm sm:text-base font-medium text-slate-800">
              Tap any character below to update your advisor &amp; top bar icon.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {BUDDY_CHARACTERS.map((char) => {
                const isSelected = activeCharacterId === char.id;
                return (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => {
                      onSelectCharacter(char.id);
                      onClose();
                    }}
                    aria-pressed={isSelected}
                    className={`relative rounded-2xl border-2 p-3 flex flex-col items-center text-center transition-colors ${
                      isSelected
                        ? 'border-blue-700 bg-blue-50/70'
                        : 'border-slate-200 bg-[#F7F8FA] hover:border-slate-400'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-blue-700 text-white inline-flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    )}
                    <img
                      src={char.portraits.happy}
                      alt={char.name}
                      className="w-20 h-20 rounded-xl bg-white border border-slate-200 object-contain"
                    />
                    <span className="mt-2 text-base font-display font-bold text-slate-900">
                      {char.name}
                    </span>
                    <span className="text-xs font-semibold text-slate-700">
                      {char.role}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Saved Local Accounts (Switch Account) */}
        {profiles.length > 0 && (
          <div className="mt-6 pt-5 border-t border-slate-200">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-5 h-5 text-slate-800" aria-hidden="true" />
              <h3 className="text-lg font-display font-bold text-slate-900">
                Switch Saved Account ({profiles.length})
              </h3>
            </div>

            <ul className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
              {profiles.map((profile) => {
                const isActive = profile.id === activeProfile?.id;
                const char = getCharacterById(profile.characterId);
                return (
                  <li key={profile.id}>
                    <button
                      type="button"
                      onClick={() => onSelectDemoUser(profile.id)}
                      className={`w-full min-h-[68px] px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-slate-900 ring-2 ring-inset ring-blue-700'
                          : 'bg-white text-slate-900 hover:bg-[#F7F8FA]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={char.portraits.happy}
                          alt={char.name}
                          className="w-10 h-10 rounded-xl border border-slate-300 bg-white object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-base sm:text-lg font-bold text-slate-900 truncate">
                            {profile.nickname}
                            {isActive ? ' (Active)' : ''}
                          </p>
                          <p className="text-xs sm:text-sm font-semibold text-slate-700 truncate">
                            {profile.email ? `${profile.email} · ` : ''}
                            {char.name} · {profile.expenses.length}{' '}
                            {profile.expenses.length === 1
                              ? 'expense'
                              : 'expenses'}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="font-mono text-base sm:text-lg font-bold tabular-nums text-slate-900">
                          {formatPeso(profile.balance)} left
                        </p>
                        <p className="text-xs sm:text-sm font-mono font-semibold tabular-nums text-slate-700">
                          of {formatPeso(profile.dailyBudget)}/day
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
