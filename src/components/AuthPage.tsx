import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, Mail, User, ArrowRight } from 'lucide-react';
import { FindMyKOLLogo, KoalaPortrait } from './KoalaMascot';

interface AuthPageProps {
  mode: 'login' | 'register';
  onSwitchMode: (mode: 'login' | 'register') => void;
  onBackHome: () => void;
  onLogin: (email: string, password: string) => { ok: boolean; error?: string };
  onRegister: (fullName: string, email: string, password: string) => { ok: boolean; error?: string };
  onDemoLogin: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  mode,
  onSwitchMode,
  onBackHome,
  onLogin,
  onRegister,
  onDemoLogin,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Masukkan alamat email yang valid.');
      return;
    }
    if (password.length < 6) {
      setError('Password minimal terdiri dari 6 karakter.');
      return;
    }

    if (mode === 'login') {
      const res = onLogin(email.trim(), password);
      if (!res.ok) setError(res.error || 'Email atau password tidak sesuai.');
    } else {
      if (!fullName.trim()) {
        setError('Masukkan nama lengkap Anda.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Konfirmasi password tidak cocok.');
        return;
      }
      const res = onRegister(fullName.trim(), email.trim(), password);
      if (!res.ok) setError(res.error || 'Gagal membuat akun.');
    }
  };

  return (
    <div className="min-h-screen lavender-mesh-bg relative flex flex-col justify-center items-center px-4 py-10 overflow-hidden">
      {/* Soft Abstract Liquid Shapes */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-20 w-96 h-96 rounded-full bg-[#E9E1FA]/90 blur-3xl" />
        <div className="absolute bottom-0 -right-24 w-[420px] h-[420px] rounded-full bg-[#7654C8]/18 blur-3xl" />
      </div>

      {/* Top Back Button */}
      <div className="relative z-10 w-full max-w-md mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#4D347F] hover:text-[#7654C8] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </button>
      </div>

      {/* Centered Glassmorphism Card */}
      <div className="relative z-10 w-full max-w-md glass-surface rounded-3xl p-7 sm:p-9">
        {/* Koala Mascot Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="animate-float-gentle mb-2">
            <KoalaPortrait variant={mode === 'login' ? 'friendly' : 'waving'} className="w-24 h-24" />
          </div>
          <FindMyKOLLogo variant="dark" size="md" />
          <h1 className="font-display font-bold text-2xl text-[#241B3D] mt-4">
            {mode === 'login' ? 'Welcome Back!' : 'Create Your Account'}
          </h1>
          <p className="text-sm text-[#85809A] mt-1">
            {mode === 'login'
              ? 'Masuk untuk melanjutkan analisis kampanye KOL Anda.'
              : 'Mulai analisis performa influencer dan audiens hari ini.'}
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 rounded-2xl bg-rose-50/90 border border-rose-200 px-4 py-3 text-xs sm:text-sm text-rose-700"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label htmlFor="auth-fullname" className="block text-xs font-semibold text-[#4D347F] mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#85809A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="auth-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nama lengkap Anda"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/80 border border-[#E9E1FA] text-sm text-[#241B3D] placeholder:text-[#85809A]/70 focus:outline-none focus:ring-2 focus:ring-[#7654C8]/40 focus:border-[#7654C8]"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-semibold text-[#4D347F] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#85809A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@perusahaan.com"
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/80 border border-[#E9E1FA] text-sm text-[#241B3D] placeholder:text-[#85809A]/70 focus:outline-none focus:ring-2 focus:ring-[#7654C8]/40 focus:border-[#7654C8]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="auth-password" className="block text-xs font-semibold text-[#4D347F] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#85809A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full pl-10 pr-11 py-3 rounded-2xl bg-white/80 border border-[#E9E1FA] text-sm text-[#241B3D] placeholder:text-[#85809A]/70 focus:outline-none focus:ring-2 focus:ring-[#7654C8]/40 focus:border-[#7654C8]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#85809A] hover:text-[#4D347F] cursor-pointer"
                aria-label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {mode === 'register' && (
            <div>
              <label htmlFor="auth-confirm" className="block text-xs font-semibold text-[#4D347F] mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#85809A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="auth-confirm"
                  type={showConfirm ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi password Anda"
                  className="w-full pl-10 pr-11 py-3 rounded-2xl bg-white/80 border border-[#E9E1FA] text-sm text-[#241B3D] placeholder:text-[#85809A]/70 focus:outline-none focus:ring-2 focus:ring-[#7654C8]/40 focus:border-[#7654C8]"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#85809A] hover:text-[#4D347F] cursor-pointer"
                  aria-label={showConfirm ? 'Sembunyikan konfirmasi password' : 'Lihat konfirmasi password'}
                >
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7654C8] to-[#5638A1] hover:from-[#6746B9] hover:to-[#4D347F] text-white font-semibold text-sm shadow-lg shadow-[#7654C8]/25 transition-all cursor-pointer"
          >
            {mode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>

        {/* Simulated Instant Demo Access */}
        <div className="mt-4">
          <button
            type="button"
            onClick={onDemoLogin}
            className="w-full py-2.5 rounded-2xl bg-[#F4F0FF] hover:bg-[#E9E1FA] border border-[#E9E1FA] text-[#4D347F] text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            Masuk Cepat dengan Akun Demo
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-[#85809A]">
          {mode === 'login' ? (
            <>
              Belum punya akun?{' '}
              <button
                type="button"
                onClick={() => {
                  setError('');
                  onSwitchMode('register');
                }}
                className="font-semibold text-[#7654C8] hover:text-[#4D347F] cursor-pointer"
              >
                Register
              </button>
            </>
          ) : (
            <>
              Sudah memiliki akun?{' '}
              <button
                type="button"
                onClick={() => {
                  setError('');
                  onSwitchMode('login');
                }}
                className="font-semibold text-[#7654C8] hover:text-[#4D347F] cursor-pointer"
              >
                Login
              </button>
            </>
          )}
        </p>

        <p className="mt-4 text-center text-[11px] text-[#85809A]/80">
          Autentikasi simulasi lokal · Data tersimpan di browser Anda
        </p>
      </div>
    </div>
  );
};
