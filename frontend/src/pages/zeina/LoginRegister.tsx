import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { accountPath, type UserRole } from '../../utils/session'

interface StoredUser {
  identifier: string
  password: string
  role: UserRole
  ownerId: string
  fullName: string
  provider: 'local'
}

const USERS_STORAGE_KEY = 'bridgeUsers'

const INITIAL_DEMO_USERS: StoredUser[] = [
  {
    ownerId: 'demo-student-1',
    identifier: 'student@bridge.com',
    password: '123',
    role: 'student',
    fullName: 'زينة اسليم',
    provider: 'local',
  },
  {
    ownerId: 'demo-employer-1',
    identifier: 'employer@bridge.com',
    password: '123',
    role: 'employer',
    fullName: 'شركة جسر',
    provider: 'local',
  },
]

function loadSavedUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY)
    if (raw === null) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(INITIAL_DEMO_USERS))
      return [...INITIAL_DEMO_USERS]
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(INITIAL_DEMO_USERS))
      return [...INITIAL_DEMO_USERS]
    }
    return parsed
  } catch {
    return [...INITIAL_DEMO_USERS]
  }
}

function saveUsersList(users: StoredUser[]): void {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
  } catch {
    // تجاهل أخطاء التخزين في البيئات المقيّدة
  }
}

export default function LoginRegister() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [role, setRole] = useState<UserRole>(params.get('role') === 'employer' ? 'employer' : 'student')
  const [fullName, setFullName] = useState<string>('')
  const [identifier, setIdentifier] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [rememberMe, setRememberMe] = useState<boolean>(true)
  const [errorMsg, setErrorMsg] = useState<string>('')
  const [successMsg, setSuccessMsg] = useState<string>('')

  function finishLogin(user: StoredUser, remember: boolean) {
    localStorage.removeItem('bridgeUser')
    localStorage.removeItem('bridgeRole')
    localStorage.removeItem('bridgeOwnerId')
    localStorage.removeItem('bridgeFullName')
    sessionStorage.removeItem('bridgeUser')
    sessionStorage.removeItem('bridgeRole')
    sessionStorage.removeItem('bridgeOwnerId')
    sessionStorage.removeItem('bridgeFullName')

    const storage = remember ? localStorage : sessionStorage
    storage.setItem('bridgeUser', user.identifier)
    storage.setItem('bridgeRole', user.role)
    storage.setItem('bridgeOwnerId', user.ownerId)
    storage.setItem('bridgeFullName', user.fullName)

    // إبقاء نسخة في localStorage لضمان استمرار التعرف على الحساب بعد التحديث
    localStorage.setItem('bridgeUser', user.identifier)
    localStorage.setItem('bridgeRole', user.role)
    localStorage.setItem('bridgeOwnerId', user.ownerId)
    localStorage.setItem('bridgeFullName', user.fullName)

    const next = params.get('next') || ''
    const allowed =
      user.role === 'employer'
        ? /^\/(dashboard|applicants|post-job)(\?|$)/
        : /^\/(account(?:\/(?:edit|cv|portfolio))?|ai-coach|career-goal|skill-analysis|browse|jobs\/[^/?#]+)(\?|$)/
    navigate(allowed.test(next) ? next : accountPath(user.role), { replace: true })
  }

  const clearMessages = () => {
    setErrorMsg('')
    setSuccessMsg('')
  }

  const handleIdentifierChange = (e: ChangeEvent<HTMLInputElement>) => {
    setIdentifier(e.target.value)
    clearMessages()
  }

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value)
    clearMessages()
  }

  const handleFullNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFullName(e.target.value)
    clearMessages()
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    clearMessages()

    const cleanId = identifier.trim().toLowerCase()
    const cleanPass = password.trim()

    if (!cleanId || !cleanPass || (mode === 'register' && !fullName.trim())) {
      setErrorMsg('يرجى تعبئة جميع الحقول المطلوبة')
      return
    }

    const latestUsers = loadSavedUsers()

    if (mode === 'login') {
      const matchedUser = latestUsers.find(
        (u) => u.identifier.trim().toLowerCase() === cleanId && u.password === cleanPass
      )

      if (!matchedUser) {
        setErrorMsg('البريد الإلكتروني أو كلمة المرور غير صحيحة')
        return
      }

      finishLogin(matchedUser, rememberMe)
      return
    }

    const exists = latestUsers.some((u) => u.identifier.trim().toLowerCase() === cleanId)
    if (exists) {
      setErrorMsg('هذا البريد الإلكتروني أو اسم المستخدم مسجّل مسبقاً')
      return
    }

    const newUser: StoredUser = {
      ownerId: crypto.randomUUID(),
      identifier: cleanId,
      password: cleanPass,
      role,
      fullName: fullName.trim(),
      provider: 'local',
    }

    const updatedUsers = [...latestUsers, newUser]
    saveUsersList(updatedUsers)
    finishLogin(newUser, true)
  }

  return (
    <div dir="rtl" className="flex flex-1 flex-col bg-[#12101c] text-white">
      <main className="w-full max-w-md mx-auto px-4 py-6 space-y-5">
        <div className="text-center space-y-2">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-[#1e1b2e] border border-zinc-700/80 flex items-center justify-center text-xl">
            🔒
          </div>
          <h1 className="text-2xl font-bold">
            {mode === 'login' ? 'تسجيل الدخول إلى جسر' : 'إنشاء حساب في جسر'}
          </h1>
          <p className="text-xs text-zinc-400">
            {mode === 'login'
              ? 'أهلاً بك مجدداً، سجّل دخولك لمتابعة فرصك ومسارك المهني'
              : 'أنشئ حسابك الآن واختر نوع الحساب المناسب لك'}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#181624] p-1 border border-zinc-800">
          <button
            type="button"
            onClick={() => {
              setMode('login')
              clearMessages()
            }}
            className={`py-2.5 rounded-lg text-sm font-semibold transition ${
              mode === 'login' ? 'bg-[#d8b4fe] text-[#12101c]' : 'text-zinc-300 hover:text-white'
            }`}
          >
            تسجيل الدخول
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register')
              clearMessages()
            }}
            className={`py-2.5 rounded-lg text-sm font-semibold transition ${
              mode === 'register' ? 'bg-[#d8b4fe] text-[#12101c]' : 'text-zinc-300 hover:text-white'
            }`}
          >
            حساب جديد
          </button>
        </div>

        {mode === 'register' && (
          <div className="space-y-2">
            <p className="text-xs text-zinc-300">نوع الحساب (يُحدد وقت إنشاء الحساب)</p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`py-3 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-2 transition ${
                  role === 'student'
                    ? 'border-purple-300 bg-[#1e1b2e] text-white'
                    : 'border-zinc-800 bg-[#181624] text-zinc-400'
                }`}
              >
                <span>🎓</span>
                <span>باحث عن عمل / طالب</span>
              </button>
              <button
                type="button"
                onClick={() => setRole('employer')}
                className={`py-3 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-2 transition ${
                  role === 'employer'
                    ? 'border-purple-300 bg-[#1e1b2e] text-white'
                    : 'border-zinc-800 bg-[#181624] text-zinc-400'
                }`}
              >
                <span>🏢</span>
                <span>صاحب عمل / منشأة</span>
              </button>
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-zinc-800 bg-[#181624] p-5 space-y-4"
        >
          {mode === 'register' && (
            <div className="space-y-1.5">
              <label className="block text-xs text-zinc-300">
                {role === 'student' ? 'الاسم الكامل' : 'اسم الشركة أو المنشأة'}
              </label>
              <input
                type="text"
                value={fullName}
                onChange={handleFullNameChange}
                placeholder={role === 'student' ? 'أدخل اسمك الكامل' : 'أدخل اسم المنشأة'}
                className="w-full rounded-xl border border-zinc-700 bg-[#12101c] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-purple-400 focus:outline-none"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="block text-xs text-zinc-300">
              البريد الإلكتروني أو اسم المستخدم
            </label>
            <div className="relative flex items-center">
              <span className="absolute right-3.5 text-zinc-400 text-sm">✉️</span>
              <input
                type="text"
                value={identifier}
                onChange={handleIdentifierChange}
                placeholder="name@example.com"
                dir="ltr"
                className="w-full rounded-xl border border-zinc-700 bg-[#12101c] pr-10 pl-3.5 py-2.5 text-left text-sm text-white placeholder-zinc-500 focus:border-purple-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs text-zinc-300">كلمة المرور</label>
            <div className="relative flex items-center">
              <span className="absolute right-3.5 text-zinc-400 text-sm">🔐</span>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={handlePasswordChange}
                placeholder="••••••••"
                dir="ltr"
                className="w-full rounded-xl border border-zinc-700 bg-[#12101c] pr-10 pl-10 py-2.5 text-left text-sm text-white placeholder-zinc-500 focus:border-purple-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 text-xs text-zinc-400 hover:text-purple-300"
                title={showPassword ? 'إخفاء' : 'إظهار'}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {mode === 'login' && (
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-purple-400 rounded"
                />
                <span>تذكرني</span>
              </label>
              <button
                type="button"
                onClick={() => setSuccessMsg('استعادة كلمة المرور غير متاحة في النسخة الحالية.')}
                className="text-purple-300 hover:underline"
              >
                نسيت كلمة المرور؟
              </button>
            </div>
          )}

          {errorMsg && <p className="text-xs text-red-400">{errorMsg}</p>}
          {successMsg && <p className="text-xs text-emerald-400">{successMsg}</p>}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#d8b4fe] py-3 text-sm font-bold text-[#12101c] hover:bg-purple-200 transition"
          >
            {mode === 'login' ? 'تسجيل الدخول ←' : 'إنشاء الحساب ←'}
          </button>
        </form>

        <p className="text-center text-xs text-zinc-400">
          {mode === 'login' ? 'ليس لديك حساب؟ ' : 'لديك حساب بالفعل؟ '}
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login')
              clearMessages()
            }}
            className="text-purple-300 font-bold hover:underline"
          >
            {mode === 'login' ? 'سجل الآن' : 'سجل الدخول'}
          </button>
        </p>
      </main>
    </div>
  )
}