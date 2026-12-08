import React, { useState } from 'react';
import {
  LayoutDashboard,
  Compass,
  BarChart3,
  MessageSquareHeart,
  ShieldCheck,
  GitCompare,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  Bookmark,
} from 'lucide-react';
import { AppView, UserAccount } from '../types';
import { FindMyKOLLogo } from './KoalaMascot';

interface DashboardLayoutProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  user: UserAccount;
  shortlistCount: number;
  onLogout: () => void;
  onGoHome: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: AppView; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'discovery', label: 'KOL Discovery', icon: Compass },
  { id: 'performance', label: 'Performance Analytics', icon: BarChart3 },
  { id: 'sentiment', label: 'Sentiment Analysis', icon: MessageSquareHeart },
  { id: 'fake-audience', label: 'Fake Audience Detection', icon: ShieldCheck },
  { id: 'comparison', label: 'Matching & Comparison', icon: GitCompare },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const VIEW_TITLES: Record<string, { title: string; subtitle: string }> = {
  dashboard: { title: 'Dashboard', subtitle: 'Ringkasan performa dan aktivitas analisis influencer Anda.' },
  discovery: { title: 'KOL Discovery', subtitle: 'Temukan dan saring kandidat KOL sesuai target audiens kampanye.' },
  performance: { title: 'Performance Analytics', subtitle: 'Evaluasi metrik engagement, views, likes, dan tren konten.' },
  sentiment: { title: 'Sentiment Analysis', subtitle: 'Klasifikasi respons komentar audiens ke sentimen positif, negatif, dan netral.' },
  'fake-audience': { title: 'Fake Audience Detection', subtitle: 'Estimasi keaslian pengikut dan pola interaksi audiens.' },
  comparison: { title: 'Matching & Comparison', subtitle: 'Bandingkan beberapa kandidat KOL secara berdampingan.' },
  reports: { title: 'Reports', subtitle: 'Ringkasan laporan analisis KOL siap unduh dalam format PDF.' },
  settings: { title: 'Settings', subtitle: 'Kelola profil akun, keamanan password, dan preferensi notifikasi.' },
};

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  currentView,
  onNavigate,
  user,
  shortlistCount,
  onLogout,
  onGoHome,
  children,
}) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const initials = user.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const meta = VIEW_TITLES[currentView] || VIEW_TITLES.dashboard;

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex flex-col h-full text-white">
      <div className="px-5 pt-6 pb-5 flex items-center justify-between border-b border-white/12">
        <button
          type="button"
          onClick={onGoHome}
          className="cursor-pointer focus-visible:outline-2 focus-visible:outline-white/70 rounded-lg"
          title="Kembali ke Landing Page"
        >
          <FindMyKOLLogo variant="light" size="md" />
        </button>
        {isMobile && (
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="p-1.5 rounded-xl hover:bg-white/15 text-white cursor-pointer"
            aria-label="Tutup Menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1.5 overflow-y-auto" aria-label="Sidebar Navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate(item.id);
                if (isMobile) setMobileSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-white/20 text-white shadow-sm backdrop-blur-md border border-white/25'
                  : 'text-[#E9E1FA]/85 hover:bg-white/10 hover:text-white border border-transparent'
              }`}
            >
              <Icon className="w-4.5 h-4.5 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/12">
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-medium text-[#E9E1FA]/90 hover:bg-white/12 hover:text-white transition-all cursor-pointer"
        >
          <LogOut className="w-4.5 h-4.5 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen lavender-mesh-bg flex text-[#241B3D]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-[264px] shrink-0 glass-sidebar sticky top-0 h-screen z-30">
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#241B3D]/40 backdrop-blur-sm"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full glass-sidebar z-10 shadow-2xl">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Context Header */}
        <header className="sticky top-0 z-20 glass-nav px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-white/70 border border-[#E9E1FA] text-[#4D347F] cursor-pointer"
              aria-label="Buka Navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-lg sm:text-xl text-[#241B3D] truncate">
                {meta.title}
              </h1>
              <p className="hidden sm:block text-xs text-[#85809A] truncate">
                {meta.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('comparison')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/80 hover:bg-white border border-[#E9E1FA] text-xs font-semibold text-[#4D347F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Lihat Shortlist & Perbandingan KOL"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#7654C8]" />
              <span>Shortlist</span>
              <span className="font-mono text-[#7654C8] tabular-nums">{shortlistCount}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('settings')}
              className="flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-2xl bg-white/80 hover:bg-white border border-[#E9E1FA] transition-colors cursor-pointer shrink-0"
              title="Pengaturan Akun"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#7654C8] to-[#4D347F] text-white font-display font-bold text-xs flex items-center justify-center">
                {initials || 'FK'}
              </div>
              <span className="hidden sm:inline text-xs font-semibold text-[#241B3D] max-w-[120px] truncate">
                {user.fullName}
              </span>
            </button>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1360px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
