import React, { useState } from 'react';
import { User, Mail, Building2, Lock, Bell, LogOut, CheckCircle2 } from 'lucide-react';
import { NotificationPrefs, UserAccount } from '../../types';

interface SettingsViewProps {
  user: UserAccount;
  notifications: NotificationPrefs;
  onUpdateProfile: (updates: Partial<UserAccount>) => void;
  onUpdateNotifications: (prefs: NotificationPrefs) => void;
  onLogout: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  user,
  notifications,
  onUpdateProfile,
  onUpdateNotifications,
  onLogout,
}) => {
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [organization, setOrganization] = useState(user.organization);
  const [role, setRole] = useState(user.role);
  const [profileSaved, setProfileSaved] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordFeedback, setPasswordFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    onUpdateProfile({
      fullName: fullName.trim(),
      email: email.trim(),
      organization: organization.trim(),
      role: role.trim(),
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordFeedback(null);
    if (!currentPassword) {
      setPasswordFeedback({ ok: false, msg: 'Masukkan password saat ini.' });
      return;
    }
    if (newPassword.length < 6) {
      setPasswordFeedback({ ok: false, msg: 'Password baru minimal 6 karakter.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordFeedback({ ok: false, msg: 'Konfirmasi password baru tidak cocok.' });
      return;
    }
    onUpdateProfile({ password: newPassword });
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordFeedback({ ok: true, msg: 'Password akun berhasil diperbarui (tersimpan lokal).' });
  };

  const togglePref = (key: keyof NotificationPrefs) => {
    onUpdateNotifications({
      ...notifications,
      [key]: !notifications[key],
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* User Profile & Account Information */}
      <form onSubmit={handleSaveProfile} className="glass-surface rounded-3xl p-6 sm:p-7 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display font-bold text-lg text-[#241B3D]">
              Profil Pengguna & Informasi Akun
            </h2>
            <p className="text-xs text-[#85809A]">
              Perbarui identitas akun yang tampil pada workspace dan laporan PDF Anda.
            </p>
          </div>
          {profileSaved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
              Tersimpan
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#4D347F] mb-1.5">Nama Lengkap</label>
            <div className="relative">
              <User className="w-4 h-4 text-[#85809A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/80 border border-[#E9E1FA] text-sm text-[#241B3D] focus:outline-none focus:ring-2 focus:ring-[#7654C8]/35"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4D347F] mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#85809A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/80 border border-[#E9E1FA] text-sm text-[#241B3D] focus:outline-none focus:ring-2 focus:ring-[#7654C8]/35"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4D347F] mb-1.5">Organisasi / Brand</label>
            <div className="relative">
              <Building2 className="w-4 h-4 text-[#85809A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/80 border border-[#E9E1FA] text-sm text-[#241B3D] focus:outline-none focus:ring-2 focus:ring-[#7654C8]/35"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4D347F] mb-1.5">Peran</label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-white/80 border border-[#E9E1FA] text-sm text-[#241B3D] focus:outline-none focus:ring-2 focus:ring-[#7654C8]/35"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-2xl bg-[#7654C8] hover:bg-[#4D347F] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Simpan Perubahan Profil
          </button>
        </div>
      </form>

      {/* Password Settings */}
      <form onSubmit={handleChangePassword} className="glass-surface rounded-3xl p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-2">
          <Lock className="w-4.5 h-4.5 text-[#7654C8]" />
          <h2 className="font-display font-bold text-lg text-[#241B3D]">Pengaturan Password</h2>
        </div>

        {passwordFeedback && (
          <div
            className={`rounded-2xl px-4 py-2.5 text-xs font-medium ${
              passwordFeedback.ok
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-rose-50 text-rose-700 border border-rose-200'
            }`}
          >
            {passwordFeedback.msg}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#4D347F] mb-1.5">Password Saat Ini</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••"
              className="w-full px-3.5 py-2.5 rounded-2xl bg-white/80 border border-[#E9E1FA] text-sm focus:outline-none focus:ring-2 focus:ring-[#7654C8]/35"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#4D347F] mb-1.5">Password Baru</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full px-3.5 py-2.5 rounded-2xl bg-white/80 border border-[#E9E1FA] text-sm focus:outline-none focus:ring-2 focus:ring-[#7654C8]/35"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#4D347F] mb-1.5">Konfirmasi Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Ulangi password baru"
              className="w-full px-3.5 py-2.5 rounded-2xl bg-white/80 border border-[#E9E1FA] text-sm focus:outline-none focus:ring-2 focus:ring-[#7654C8]/35"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-2xl bg-[#F4F0FF] hover:bg-[#E9E1FA] text-[#4D347F] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Perbarui Password
          </button>
        </div>
      </form>

      {/* Notification Preferences & Logout */}
      <div className="glass-surface rounded-3xl p-6 sm:p-7 space-y-5">
        <div className="flex items-center gap-2">
          <Bell className="w-4.5 h-4.5 text-[#7654C8]" />
          <h2 className="font-display font-bold text-lg text-[#241B3D]">Preferensi Notifikasi</h2>
        </div>

        <div className="divide-y divide-[#E9E1FA]">
          {[
            {
              key: 'weeklyDigest' as const,
              title: 'Ringkasan Performa Mingguan',
              desc: 'Terima rangkuman tren engagement rate dan performa shortlist mingguan.',
            },
            {
              key: 'authenticityAlerts' as const,
              title: 'Peringatan Indikasi Fake Audience',
              desc: 'Tandai kandidat KOL jika estimasi audiens mencurigakan melebihi 15%.',
            },
            {
              key: 'shortlistUpdates' as const,
              title: 'Pembaruan Aktivitas Shortlist',
              desc: 'Simpan log otomatis setiap kali analisis atau laporan PDF dibuat.',
            },
          ].map((item) => {
            const active = notifications[item.key];
            return (
              <div key={item.key} className="py-3.5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#241B3D]">{item.title}</p>
                  <p className="text-xs text-[#85809A]">{item.desc}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={active}
                  onClick={() => togglePref(item.key)}
                  className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                    active ? 'bg-[#7654C8]' : 'bg-[#E9E1FA]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                      active ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-[#E9E1FA] flex items-center justify-between">
          <p className="text-xs text-[#85809A]">Keluar dari sesi workspace FindMyKOL saat ini.</p>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};
