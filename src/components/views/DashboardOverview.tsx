import React, { useState } from 'react';
import {
  Users,
  TrendingUp,
  Eye,
  ShieldCheck,
  ArrowUpRight,
  BarChart3,
  FileText,
  MessageSquareHeart,
  ArrowRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { ActivityItem, AppView, KolProfile } from '../../types';
import { KoalaPortrait } from '../KoalaMascot';

interface DashboardOverviewProps {
  kols: KolProfile[];
  shortlistIds: string[];
  activities: ActivityItem[];
  onSelectKolAndNavigate: (kolId: string, view: AppView) => void;
  onNavigate: (view: AppView) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  kols,
  shortlistIds,
  activities,
  onSelectKolAndNavigate,
  onNavigate,
}) => {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('30d');

  const avgEngagement = (
    kols.reduce((acc, k) => acc + k.engagementRate, 0) / kols.length
  ).toFixed(1);

  const totalAudienceM = (
    kols.reduce((acc, k) => acc + k.followers, 0) / 1000000
  ).toFixed(2);

  const avgAuthenticity = (
    kols.reduce((acc, k) => acc + k.authenticityScore, 0) / kols.length
  ).toFixed(1);

  const trendMultiplier = timeframe === '7d' ? 0.96 : timeframe === '90d' ? 1.07 : 1;

  const performanceTrendData = kols[0].performanceTrend.map((pt, idx) => ({
    date: pt.date,
    engagementRate: Number((pt.engagementRate * trendMultiplier + (idx % 2 === 0 ? 0.3 : -0.1)).toFixed(1)),
    reach: Math.round(pt.reach * trendMultiplier * 1.45),
  }));

  const engagementBarData = kols.slice(0, 6).map((k) => ({
    name: k.username.replace('@', ''),
    engagement: k.engagementRate,
    authenticity: k.authenticityScore,
  }));

  const activityIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'report':
        return FileText;
      case 'sentiment':
        return MessageSquareHeart;
      case 'authenticity':
        return ShieldCheck;
      default:
        return BarChart3;
    }
  };

  const shortlistedKols = kols.filter((k) => shortlistIds.includes(k.id));

  return (
    <div className="space-y-6">
      {/* Welcome Banner with Koala Mascot */}
      <div className="glass-surface rounded-3xl p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#F4F0FF] border border-[#E9E1FA] flex items-center justify-center shrink-0">
            <KoalaPortrait variant="friendly" className="w-14 h-14" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg sm:text-xl text-[#241B3D]">
              Overview Analisis Kampanye KOL
            </h2>
            <p className="text-xs sm:text-sm text-[#85809A] mt-0.5">
              Pantau ringkasan engagement rate, jangkauan audiens, dan skor autentisitas dari data simulasi KOL.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('discovery')}
            className="px-4 py-2.5 rounded-2xl bg-white/80 hover:bg-white border border-[#E9E1FA] text-xs font-semibold text-[#4D347F] transition-colors cursor-pointer whitespace-nowrap"
          >
            Cari KOL Baru
          </button>
          <button
            type="button"
            onClick={() => onNavigate('performance')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[#7654C8] hover:bg-[#4D347F] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            Analisis Username
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Overview Statistics (4 KPIs) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {[
          {
            label: 'Total Influencers Analyzed',
            value: `${kols.length * 3}`,
            delta: '+12% bulan ini',
            icon: Users,
          },
          {
            label: 'Average Engagement Rate',
            value: `${avgEngagement}%`,
            delta: '+0.6% vs rata-rata',
            icon: TrendingUp,
          },
          {
            label: 'Total Audience',
            value: `${totalAudienceM}M`,
            delta: 'Lintas 3 platform',
            icon: Eye,
          },
          {
            label: 'Audience Authenticity Score',
            value: `${avgAuthenticity}%`,
            delta: 'Estimasi simulasi',
            icon: ShieldCheck,
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-surface rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-[#85809A]">{stat.label}</span>
                <div className="w-9 h-9 rounded-xl bg-[#F4F0FF] border border-[#E9E1FA] flex items-center justify-center text-[#7654C8]">
                  <Icon className="w-4.5 h-4.5" />
                </div>
              </div>
              <p className="font-display font-bold text-2xl sm:text-3xl text-[#241B3D] tabular-nums">
                {stat.value}
              </p>
              <p className="text-xs text-[#7654C8] font-medium mt-1.5">{stat.delta}</p>
            </div>
          );
        })}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Influencer Performance Trend */}
        <div className="lg:col-span-8 glass-surface rounded-3xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#241B3D]">
                Influencer Performance Trend
              </h3>
              <p className="text-xs text-[#85809A]">
                Rata-rata tren Engagement Rate (%) & Reach (K)
              </p>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F4F0FF] border border-[#E9E1FA]">
              {(['7d', '30d', '90d'] as const).map((tf) => (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    timeframe === tf
                      ? 'bg-[#7654C8] text-white shadow-xs'
                      : 'text-[#4D347F] hover:bg-white/60'
                  }`}
                >
                  {tf === '7d' ? 'Last 7 Days' : tf === '30d' ? 'Last 30 Days' : 'Last 90 Days'}
                </button>
              ))}
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceTrendData}>
                <defs>
                  <linearGradient id="dashErGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7654C8" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#7654C8" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9E1FA" />
                <XAxis dataKey="date" tick={{ fill: '#85809A', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#85809A', fontSize: 12 }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255,255,255,0.94)',
                    borderRadius: '14px',
                    border: '1px solid #E9E1FA',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="engagementRate"
                  name="Engagement Rate (%)"
                  stroke="#7654C8"
                  strokeWidth={2.5}
                  fill="url(#dashErGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Analysis Activity */}
        <div className="lg:col-span-4 glass-surface rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-base sm:text-lg text-[#241B3D]">
                Recent Analysis Activity
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('reports')}
                className="text-xs font-semibold text-[#7654C8] hover:text-[#4D347F] cursor-pointer"
              >
                Lihat Reports
              </button>
            </div>

            <div className="space-y-3">
              {activities.slice(0, 5).map((act) => {
                const Icon = activityIcon(act.type);
                const targetView: AppView =
                  act.type === 'report'
                    ? 'reports'
                    : act.type === 'sentiment'
                    ? 'sentiment'
                    : act.type === 'authenticity'
                    ? 'fake-audience'
                    : 'performance';

                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => onSelectKolAndNavigate(act.kolId, targetView)}
                    className="w-full text-left flex items-start gap-3 p-3 rounded-2xl bg-white/55 hover:bg-white/90 border border-[#E9E1FA]/80 transition-all cursor-pointer group"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#F4F0FF] text-[#7654C8] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#241B3D] truncate">{act.title}</p>
                      <p className="text-xs text-[#85809A] truncate mt-0.5">
                        {act.target} · {act.timestamp}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#85809A] group-hover:text-[#7654C8] shrink-0 mt-0.5" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#E9E1FA] flex items-center justify-between text-xs">
            <span className="text-[#85809A]">KOL di Shortlist Anda</span>
            <button
              type="button"
              onClick={() => onNavigate('comparison')}
              className="font-semibold text-[#7654C8] hover:text-[#4D347F] cursor-pointer tabular-nums"
            >
              {shortlistedKols.length} kandidat tersimpan
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row: Engagement Rate Chart + Audience Reach Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Engagement Rate Chart */}
        <div className="glass-surface rounded-3xl p-5 sm:p-6">
          <div className="mb-4">
            <h3 className="font-display font-bold text-base text-[#241B3D]">
              Engagement Rate Chart
            </h3>
            <p className="text-xs text-[#85809A]">
              Perbandingan rata-rata engagement rate (%) antar KOL teratas
            </p>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={engagementBarData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9E1FA" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#85809A', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#85809A', fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    borderRadius: '14px',
                    border: '1px solid #E9E1FA',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="engagement" name="Engagement Rate (%)" fill="#7654C8" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Audience Reach Chart */}
        <div className="glass-surface rounded-3xl p-5 sm:p-6">
          <div className="mb-4">
            <h3 className="font-display font-bold text-base text-[#241B3D]">
              Audience Reach Chart
            </h3>
            <p className="text-xs text-[#85809A]">
              Estimasi jangkauan audiens mingguan (ribuan akun unik)
            </p>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceTrendData}>
                <defs>
                  <linearGradient id="reachGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#9E7EEB" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#9E7EEB" stopOpacity={0.03} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9E1FA" />
                <XAxis dataKey="date" tick={{ fill: '#85809A', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#85809A', fontSize: 11 }} axisLine={false} tickLine={false} unit="K" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    borderRadius: '14px',
                    border: '1px solid #E9E1FA',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="reach"
                  name="Audience Reach (K)"
                  stroke="#4D347F"
                  strokeWidth={2.2}
                  fill="url(#reachGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
