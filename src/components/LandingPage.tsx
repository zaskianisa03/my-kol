import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  MessageSquareHeart,
  ShieldCheck,
  Target,
  TrendingDown,
  Users,
  AlertTriangle,
  Search,
  Cpu,
  LayoutDashboard,
  Mail,
  Instagram,
  Menu,
  X,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { FindMyKOLLogo, KoalaHeroIllustration, KoalaPortrait } from './KoalaMascot';
import { MOCK_KOLS } from '../data/mockKols';

interface LandingPageProps {
  onNavigateLogin: () => void;
  onNavigateRegister: () => void;
  isAuthenticated: boolean;
  onEnterDashboard: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigateLogin,
  onNavigateRegister,
  isAuthenticated,
  onEnterDashboard,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [previewKolId, setPreviewKolId] = useState<string>(MOCK_KOLS[0].id);

  const previewKol = MOCK_KOLS.find((k) => k.id === previewKolId) || MOCK_KOLS[0];

  const handlePrimaryStart = () => {
    if (isAuthenticated) {
      onEnterDashboard();
    } else {
      onNavigateRegister();
    }
  };

  return (
    <div className="min-h-screen lavender-mesh-bg relative overflow-x-hidden text-[#241B3D]">
      {/* Abstract Soft Liquid Lavender Shapes */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-0" aria-hidden="true">
        <div className="absolute -top-28 -left-24 w-[440px] h-[440px] rounded-full bg-[#E9E1FA]/80 blur-3xl" />
        <div className="absolute top-[22%] -right-32 w-[480px] h-[480px] rounded-full bg-[#7654C8]/12 blur-3xl" />
        <div className="absolute bottom-[10%] left-[8%] w-[360px] h-[360px] rounded-full bg-[#DDD2F8]/70 blur-3xl" />
      </div>

      {/* A. Glassmorphic Navigation Bar (3-zone contract) */}
      <header className="sticky top-0 z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-8">
          <a href="#home" className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#7654C8] rounded-lg">
            <FindMyKOLLogo variant="dark" size="md" />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#241B3D]/80">
            <a href="#home" className="hover:text-[#7654C8] transition-colors whitespace-nowrap shrink-0">
              Home
            </a>
            <a href="#features" className="hover:text-[#7654C8] transition-colors whitespace-nowrap shrink-0">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-[#7654C8] transition-colors whitespace-nowrap shrink-0">
              How It Works
            </a>
            <a href="#about-us" className="hover:text-[#7654C8] transition-colors whitespace-nowrap shrink-0">
              About Us
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            {isAuthenticated ? (
              <button
                onClick={onEnterDashboard}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#7654C8] hover:bg-[#4D347F] text-white text-sm font-semibold shadow-md shadow-[#7654C8]/25 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                Open Dashboard
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <>
                <button
                  onClick={onNavigateLogin}
                  className="px-4 py-2 text-sm font-semibold text-[#4D347F] hover:text-[#7654C8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Login
                </button>
                <button
                  onClick={onNavigateRegister}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#7654C8] to-[#5E3FA8] hover:from-[#6746B9] hover:to-[#4D347F] text-white text-sm font-semibold shadow-md shadow-[#7654C8]/25 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-xl text-[#4D347F] hover:bg-[#E9E1FA]/60 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden px-5 pb-5 pt-2 border-t border-[#7654C8]/10 bg-white/85 backdrop-blur-xl space-y-3">
            <div className="flex flex-col gap-2 text-sm font-medium text-[#241B3D]">
              <a href="#home" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2 rounded-xl hover:bg-[#F4F0FF]">
                Home
              </a>
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2 rounded-xl hover:bg-[#F4F0FF]">
                Features
              </a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2 rounded-xl hover:bg-[#F4F0FF]">
                How It Works
              </a>
              <a href="#about-us" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2 rounded-xl hover:bg-[#F4F0FF]">
                About Us
              </a>
            </div>
            <div className="flex items-center gap-3 pt-2 border-t border-[#E9E1FA]">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateLogin();
                }}
                className="flex-1 py-2.5 rounded-2xl border border-[#7654C8]/30 text-sm font-semibold text-[#4D347F]"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handlePrimaryStart();
                }}
                className="flex-1 py-2.5 rounded-2xl bg-[#7654C8] text-white text-sm font-semibold"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* B. Hero Section */}
        <section id="home" className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold tracking-wide text-[#7654C8]">
                FindMyKOL · Your KOL, Your Call.
              </p>

              <h1
                className="font-display font-bold text-[#241B3D] leading-[1.12] tracking-tight"
                style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)', textWrap: 'balance' }}
              >
                Make Every Influencer Campaign{' '}
                <span className="bg-gradient-to-r from-[#7654C8] to-[#4D347F] bg-clip-text text-transparent">
                  Count.
                </span>
              </h1>

              <p className="font-display text-lg sm:text-xl font-semibold text-[#4D347F]">
                Analyze Smarter. Choose Better. Grow Bigger.
              </p>

              <p className="text-base sm:text-lg text-[#85809A] leading-relaxed max-w-xl">
                Analisis performa influencer, pahami interaksi audiens, dan temukan strategi pemasaran yang lebih tepat bersama FindMyKOL.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={handlePrimaryStart}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#7654C8] to-[#5638A1] hover:from-[#6746B9] hover:to-[#4D347F] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#7654C8]/30 hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isAuthenticated ? 'Go to Dashboard' : 'Get Started'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl glass-surface text-[#4D347F] hover:bg-white/90 font-semibold text-sm sm:text-base transition-all whitespace-nowrap shrink-0"
                >
                  Explore Features
                </a>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#85809A]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7654C8]" />
                  Multi-platform KOL scoring
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7654C8]" />
                  Sentiment & authenticity audit
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7654C8]" />
                  PDF campaign reports
                </span>
              </div>
            </div>

            {/* Right Visual: Koala Mascot with Laptop + Floating Glass Analytics Cards */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div className="relative w-full max-w-[520px] min-h-[380px] sm:min-h-[430px] rounded-[28px] glass-surface p-6 sm:p-8 flex items-center justify-center overflow-visible">
                {/* Soft Lavender Halo */}
                <div
                  className="absolute inset-6 rounded-full bg-gradient-to-br from-[#E9E1FA]/80 via-[#F4F0FF]/50 to-[#7654C8]/15 blur-2xl pointer-events-none"
                  aria-hidden="true"
                />

                {/* Koala Mascot Centerpiece */}
                <div className="relative z-10 animate-float-slow flex justify-center">
                  <KoalaHeroIllustration className="w-[290px] sm:w-[340px] h-auto drop-shadow-xl" />
                </div>

                {/* Floating Card 1: Engagement Rate */}
                <div className="hidden sm:block absolute -top-5 right-4 z-20 glass-surface rounded-2xl px-4 py-3 w-48 animate-float-gentle">
                  <p className="text-[11px] font-medium text-[#85809A]">Engagement Rate</p>
                  <div className="flex items-baseline justify-between mt-1">
                    <span className="font-display text-2xl font-bold text-[#241B3D] tabular-nums">8.7%</span>
                    <span className="text-xs font-semibold text-emerald-600 tabular-nums">+1.2%</span>
                  </div>
                  <div className="h-10 mt-1.5">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={MOCK_KOLS[0].performanceTrend}>
                        <defs>
                          <linearGradient id="heroMiniGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#7654C8" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#7654C8" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <Area
                          type="monotone"
                          dataKey="engagementRate"
                          stroke="#7654C8"
                          strokeWidth={2}
                          fill="url(#heroMiniGrad)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Floating Card 2: Followers & Authenticity */}
                <div className="hidden sm:block absolute -bottom-5 left-4 z-20 glass-surface rounded-2xl px-4 py-3 w-52">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#85809A]">Followers Evaluated</span>
                    <Users className="w-3.5 h-3.5 text-[#7654C8]" />
                  </div>
                  <p className="font-display text-xl font-bold text-[#241B3D] mt-0.5 tabular-nums">2.5M+</p>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-[#4D347F]">
                    <span>Audience Authenticity</span>
                    <span className="font-mono font-semibold tabular-nums">91.2%</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-[#E9E1FA] overflow-hidden">
                    <div className="h-full w-[91%] rounded-full bg-gradient-to-r from-[#7654C8] to-[#9E7EEB]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* C. Problem Section */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#7654C8] mb-2">Industry Challenges</p>
            <h2
              className="font-display font-bold text-3xl sm:text-4xl text-[#241B3D] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Make Better Decisions with Data.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Target,
                title: 'Efektivitas Sulit Diukur',
                desc: 'Sulit mengukur efektivitas influencer secara akurat sebelum mengalokasikan anggaran kampanye.',
              },
              {
                icon: TrendingDown,
                title: 'Followers Tinggi ≠ Engagement',
                desc: 'Jumlah followers yang tinggi belum tentu menghasilkan interaksi dan engagement yang baik.',
              },
              {
                icon: MessageSquareHeart,
                title: 'Respons Audiens Tersembunyi',
                desc: 'Sulit memahami respons serta sentimen audiens terhadap konten dan pesan brand secara manual.',
              },
              {
                icon: AlertTriangle,
                title: 'Risiko Fake Followers',
                desc: 'Fake followers dapat memengaruhi kredibilitas influencer serta menurunkan performa konversi.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="glass-surface rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#7654C8]/10"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#F4F0FF] border border-[#E9E1FA] flex items-center justify-center text-[#7654C8] mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-semibold text-base text-[#241B3D] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#85809A] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* D. Features Section */}
        <section id="features" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#7654C8] mb-2">Core Capabilities</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#241B3D] tracking-tight">
                Analisis Lengkap dalam Satu Workspace
              </h2>
            </div>
            <button
              onClick={handlePrimaryStart}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#7654C8] hover:text-[#4D347F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Coba Semua Fitur
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01.',
                icon: BarChart3,
                title: 'Performance Analytics',
                desc: 'Menganalisis jumlah followers, likes, comments, views, dan engagement rate untuk mengetahui performa influencer.',
                metric: 'Followers · Likes · Views · ER%',
              },
              {
                num: '02.',
                icon: MessageSquareHeart,
                title: 'Sentiment Analysis',
                desc: 'Mengidentifikasi komentar audiens berdasarkan sentimen positif, negatif, dan netral.',
                metric: 'Positif · Negatif · Netral',
              },
              {
                num: '03.',
                icon: ShieldCheck,
                title: 'Fake Audience Detection',
                desc: 'Membantu mengidentifikasi indikasi audiens tidak autentik untuk mengevaluasi kredibilitas influencer.',
                metric: 'Authenticity Score · Pola Audiens',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="group glass-surface rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/85 hover:shadow-xl hover:shadow-[#7654C8]/12"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7654C8] to-[#4D347F] text-white flex items-center justify-center shadow-md shadow-[#7654C8]/25 group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-sm font-semibold text-[#85809A]">{feat.num}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#241B3D] mb-3">
                    {feat.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#85809A] leading-relaxed mb-5">
                    {feat.desc}
                  </p>
                  <div className="pt-4 border-t border-[#E9E1FA] text-xs font-medium text-[#7654C8]">
                    {feat.metric}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* E. How It Works */}
        <section id="how-it-works" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-sm font-semibold text-[#7654C8] mb-2">Workflow</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#241B3D] tracking-tight">
              How It Works
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Horizontal Connector Line (Desktop) */}
            <div
              className="hidden md:block absolute top-11 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-[#E9E1FA] via-[#7654C8]/50 to-[#E9E1FA] -z-0"
              aria-hidden="true"
            />

            {[
              {
                step: '1',
                icon: Search,
                title: 'Input Influencer Data',
                desc: 'Pengguna memasukkan username atau memilih profil data influencer yang ingin dievaluasi.',
              },
              {
                step: '2',
                icon: Cpu,
                title: 'Analyze Data',
                desc: 'Sistem memproses metrik performa, sentimen komentar, dan pola autentisitas audiens.',
              },
              {
                step: '3',
                icon: LayoutDashboard,
                title: 'Get Insights',
                desc: 'Pengguna memperoleh hasil analisis lengkap melalui dashboard interaktif dan laporan PDF.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="relative z-10 flex flex-col items-center text-center glass-surface rounded-3xl p-7">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#7654C8] to-[#4D347F] text-white flex items-center justify-center shadow-lg shadow-[#7654C8]/25 mb-5 relative">
                    <Icon className="w-7 h-7" />
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white text-[#4D347F] border border-[#E9E1FA] font-mono text-xs font-bold flex items-center justify-center shadow-sm">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#241B3D] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#85809A] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* F. Dashboard Preview */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="glass-surface rounded-[28px] p-6 sm:p-10 overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
              <div>
                <p className="text-sm font-semibold text-[#7654C8] mb-1">Interactive Preview</p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#241B3D]">
                  Dashboard FindMyKOL
                </h2>
                <p className="text-sm text-[#85809A] mt-1">
                  Pilih contoh profil KOL di bawah untuk meninjau pratinjau metrik performa dan kualitas audiens.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#F4F0FF] border border-[#E9E1FA]">
                {MOCK_KOLS.slice(0, 3).map((kol) => (
                  <button
                    key={kol.id}
                    type="button"
                    onClick={() => setPreviewKolId(kol.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      previewKolId === kol.id
                        ? 'bg-[#7654C8] text-white shadow-sm'
                        : 'text-[#4D347F] hover:bg-white/70'
                    }`}
                  >
                    {kol.username}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Simulated Sidebar Mini-Panel + Profile */}
              <div className="lg:col-span-4 rounded-2xl bg-gradient-to-br from-[#4D347F] to-[#7654C8] text-white p-6 flex flex-col justify-between">
                <div>
                  <FindMyKOLLogo variant="light" size="sm" />
                  <div className="mt-6 flex items-center gap-3.5">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center font-display font-bold text-base bg-white/20 border border-white/30"
                    >
                      {previewKol.avatarInitials}
                    </div>
                    <div>
                      <p className="font-display font-semibold text-base">{previewKol.username}</p>
                      <p className="text-xs text-[#E9E1FA]">
                        {previewKol.platform} · {previewKol.category}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-[#E9E1FA]/90 mt-4 leading-relaxed">
                    {previewKol.bio}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[11px] text-[#E9E1FA]/80">Followers</p>
                    <p className="font-display font-bold text-lg tabular-nums">{previewKol.followersLabel}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#E9E1FA]/80">Engagement Rate</p>
                    <p className="font-display font-bold text-lg tabular-nums">{previewKol.engagementRate}%</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#E9E1FA]/80">Positive Sentiment</p>
                    <p className="font-display font-bold text-lg tabular-nums">{previewKol.sentiment.positivePct}%</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#E9E1FA]/80">Authenticity</p>
                    <p className="font-display font-bold text-lg tabular-nums">{previewKol.authenticityScore}/100</p>
                  </div>
                </div>
              </div>

              {/* Trend Chart Preview */}
              <div className="lg:col-span-8 rounded-2xl bg-white/75 border border-[#E9E1FA] p-5 sm:p-6 flex flex-col justify-between">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-display font-semibold text-base text-[#241B3D]">
                      Influencer Performance Trend ({previewKol.username})
                    </h3>
                    <p className="text-xs text-[#85809A]">Simulasi tren engagement rate 30 hari terakhir</p>
                  </div>
                  <button
                    onClick={handlePrimaryStart}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F4F0FF] hover:bg-[#E9E1FA] text-[#4D347F] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Buka Analisis Lengkap
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={previewKol.performanceTrend}>
                      <defs>
                        <linearGradient id="previewTrendGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#7654C8" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#7654C8" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E9E1FA" />
                      <XAxis dataKey="date" tick={{ fill: '#85809A', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis
                        tick={{ fill: '#85809A', fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                        unit="%"
                        domain={['dataMin - 1', 'dataMax + 1']}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255,255,255,0.92)',
                          borderRadius: '14px',
                          border: '1px solid #E9E1FA',
                          color: '#241B3D',
                          fontSize: '12px',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="engagementRate"
                        name="Engagement Rate (%)"
                        stroke="#7654C8"
                        strokeWidth={2.5}
                        fill="url(#previewTrendGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* G. About Us */}
        <section id="about-us" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="glass-surface rounded-[28px] p-8 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <p className="text-sm font-semibold text-[#7654C8]">About Us</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#241B3D]">
                Dibangun untuk Strategi Digital yang Lebih Terukur
              </h2>
              <p className="text-base sm:text-lg text-[#85809A] leading-relaxed">
                FindMyKOL dikembangkan oleh tim mahasiswa yang berfokus pada pemanfaatan teknologi dan analisis data untuk membantu meningkatkan efektivitas strategi pemasaran digital.
              </p>
              <div className="pt-2">
                <button
                  onClick={handlePrimaryStart}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#7654C8] hover:bg-[#4D347F] text-white text-sm font-semibold transition-all cursor-pointer"
                >
                  Mulai Analisis Sekarang
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="md:col-span-5 flex justify-center">
              <div className="relative rounded-3xl bg-gradient-to-br from-[#F4F0FF] to-[#E9E1FA]/70 border border-white p-6 flex items-center justify-center">
                <KoalaPortrait variant="waving" className="w-44 h-44 drop-shadow-md animate-float-gentle" />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* H. Footer */}
      <footer className="relative z-10 border-t border-[#E9E1FA] bg-white/60 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <FindMyKOLLogo variant="dark" size="sm" />
            <p className="text-xs text-[#85809A]">Your KOL, Your Call.</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#85809A]">
            <a href="#about-us" className="hover:text-[#7654C8] transition-colors">
              About Us
            </a>
            <a href="mailto:hello@findmykol.com" className="inline-flex items-center gap-1.5 hover:text-[#7654C8] transition-colors">
              <Mail className="w-4 h-4" />
              hello@findmykol.com
            </a>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handlePrimaryStart();
              }}
              className="inline-flex items-center gap-1.5 hover:text-[#7654C8] transition-colors"
            >
              <Instagram className="w-4 h-4" />
              @findmykol.id
            </a>
          </div>

          <p className="text-xs text-[#85809A]">© 2025 FindMyKOL. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
