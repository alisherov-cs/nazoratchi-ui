import { Button, Input, Segmented, Tabs, message } from 'antd';
import { Building2, ShieldCheck, Sparkles, UserRound, Phone } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { clearAuthToken, isAuthenticated, setAuthToken } from '../app/auth';
import { ThemeToggleButton } from '../components/common/ThemeToggleButton';
import { useLogin } from '../features/auth/hooks/useLogin';

type LoginMode = 'phone' | 'username';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const loginMutation = useLogin();
  const [mode, setMode] = useState<LoginMode>('phone');
  const [credential, setCredential] = useState('');

  const from = useMemo(() => {
    const state = location.state as { from?: string } | null;
    return state?.from || '/';
  }, [location.state]);

  if (isAuthenticated()) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async () => {
    if (!credential.trim()) {
      message.warning(mode === 'phone' ? 'Telefon raqamini kiriting' : 'Foydalanuvchi nomini kiriting');
      return;
    }

    try {
      const result = await loginMutation.mutateAsync({ mode, credential });
      setAuthToken(result.token);
      message.success('Muvaffaqiyatli kirdingiz');
      navigate(from, { replace: true });
    } catch {
      clearAuthToken();
      message.error('Kirish muvaffaqiyatsiz');
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.16),transparent_24%),radial-gradient(circle_at_top_right,rgba(34,197,94,0.12),transparent_22%),linear-gradient(180deg,rgba(2,6,23,1)_0%,rgba(4,11,22,1)_100%)] text-white">
      <div className="absolute inset-0 opacity-30 soft-grid" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/40 to-transparent" />

      <header className="relative z-10 flex items-center justify-between px-5 py-5 md:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-orange-500 text-white shadow-[0_0_0_8px_rgba(249,115,22,0.12)]">
            <Building2 size={20} />
          </div>
          <div>
            <div className="text-lg font-semibold tracking-wide">Nazoratchi</div>
            <div className="text-xs text-white/45">Employee schedule control</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/65">UZ</span>
          <ThemeToggleButton />
        </div>
      </header>

      <main className="relative z-10 grid min-h-[calc(100vh-88px)] place-items-center px-4 pb-8">
        <div className="w-full max-w-[460px]">
          <div className="glass-card rounded-[28px] border border-white/10 bg-white/95 p-5 text-zinc-900 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl dark:bg-zinc-950/70 dark:text-white md:p-6">
            <div className="mb-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-500">
                <Sparkles size={14} />
                Xavfsiz kirish
              </div>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight">Tizimga kirish</h1>
              <p className="mt-2 text-sm text-zinc-500 dark:text-white/50">
                Telefon raqam yoki foydalanuvchi nomi orqali tizimga kiring.
              </p>
            </div>

            <Tabs
              activeKey={mode}
              onChange={(value) => setMode(value as LoginMode)}
              items={[
                {
                  key: 'phone',
                  label: (
                    <span className="inline-flex items-center gap-2">
                      <Phone size={14} /> Telefon raqami
                    </span>
                  ),
                },
                {
                  key: 'username',
                  label: (
                    <span className="inline-flex items-center gap-2">
                      <UserRound size={14} /> Foydalanuvchi nomi
                    </span>
                  ),
                },
              ]}
            />

            <div className="mt-3 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-white/70">
                  {mode === 'phone' ? 'Telefon raqami' : 'Foydalanuvchi nomi'}
                </label>
                <Input
                  size="large"
                  placeholder={mode === 'phone' ? '+998 90 123 45 67' : 'admin'}
                  value={credential}
                  onChange={(e) => setCredential(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      void handleSubmit();
                    }
                  }}
                />
              </div>

              <div className="rounded-2xl border border-orange-500/15 bg-orange-500/5 p-4 text-sm text-zinc-600 dark:text-white/60">
                <div className="flex items-start gap-3">
                  <ShieldCheck size={18} className="mt-0.5 shrink-0 text-orange-500" />
                  <p>
                    Bu demo kirish oynasi. Backend ulaganda tokenni saqlash va rol bo‘yicha redirectni shu yerga ulaysan.
                  </p>
                </div>
              </div>

              <Button
                block
                type="primary"
                size="large"
                loading={loginMutation.isPending}
                onClick={() => void handleSubmit()}
                className="h-12 font-medium"
              >
                Kirish
              </Button>

              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/5 px-4 py-3 text-sm text-zinc-500 dark:bg-white/5 dark:text-white/55">
                <span>Kira olmayapsanmi?</span>
                <a href="mailto:support@example.com" className="text-orange-500 hover:underline">
                  Biz bilan bog‘laning
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
