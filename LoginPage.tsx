import { useState } from 'react';
import { Lock, LogIn } from 'lucide-react';
import { useAuth } from '../lib/auth';

export default function LoginPage() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!email.trim() || !password) {
      setError('ایمیل و رمز عبور را وارد کنید.');
      return;
    }
    setBusy(true);
    setError((await signIn(email.trim(), password)) ?? '');
    setBusy(false);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20 animate-fade-up">
      <div className="rounded-3xl border border-night-600 bg-night-800/60 p-8">
        <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 grid place-items-center mx-auto mb-5">
          <Lock className="text-emerald-400" size={24} />
        </div>
        <h1 className="text-2xl font-black text-center">ورود به پنل مدیریت</h1>
        <p className="text-slate-400 text-sm text-center mt-2">
          برای مدیریت فروشگاه وارد شوید.
        </p>

        <div className="mt-7 space-y-3">
          <input
            type="email"
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ایمیل"
            className="w-full bg-night-900 border border-night-600 rounded-xl py-3 px-4 text-sm text-left outline-none focus:border-emerald-500/60"
          />
          <input
            type="password"
            dir="ltr"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            placeholder="رمز عبور"
            className="w-full bg-night-900 border border-night-600 rounded-xl py-3 px-4 text-sm text-left outline-none focus:border-emerald-500/60"
          />
          {error && <p className="text-xs text-red-400 text-center">{error}</p>}
          <button
            onClick={submit}
            disabled={busy}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 text-night-950 font-bold hover:bg-emerald-400 transition-colors disabled:opacity-60"
          >
            <LogIn size={17} />
            {busy ? 'در حال ورود...' : 'ورود'}
          </button>
        </div>
      </div>
    </div>
  );
}
