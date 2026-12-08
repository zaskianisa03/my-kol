import React, { useEffect, useState } from 'react';
import { Search, BadgeCheck, ThumbsUp, MessageCircle, Eye, Users, TrendingUp } from 'lucide-react';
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
import { KolProfile } from '../../types';
import { KoalaPortrait } from '../KoalaMascot';
import { formatCompactNumber, resolveOrSynthesizeKol } from '../../data/mockKols';

interface PerformanceAnalyticsViewProps {
  kols: KolProfile[];
  activeKol: KolProfile;
  onSelectKol: (kol: KolProfile) => void;
  onLogActivity: (kol: KolProfile) => void;
}

export const PerformanceAnalyticsView: React.FC<PerformanceAnalyticsViewProps> = ({
  kols,
  activeKol,
  onSelectKol,
  onLogActivity,
}) => {
  const [query, setQuery] = useState(activeKol.username);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [chartMetric, setChartMetric] = useState<'engagementRate' | 'views'>('engagementRate');

  useEffect(() => {
    setQuery(activeKol.username);
  }, [activeKol.username]);

  const runAnalysis = (targetUsername: string) => {
    const trimmed = targetUsername.trim();
    if (!trimmed) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      const resolved = resolveOrSynthesizeKol(trimmed);
      onSelectKol(resolved);
      onLogActivity(resolved);
      setIsAnalyzing(false);
    }, 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runAnalysis(query);
  };

  return (
    <div className="space-y-6">
      {/* Search & Analyze Bar */}
      <div className="glass-surface rounded-3xl p-5 sm:p-6 space-y-4">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#85809A] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Masukkan username influencer (contoh: @jessica.id, @beautywithme)..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/85 border border-[#E9E1FA] text-sm text-[#241B3D] placeholder:text-[#85809A] focus:outline-none focus:ring-2 focus:ring-[#7654C8]/40"
            />
          </div>
          <button
            type="submit"
            disabled={isAnalyzing}
            className="px-7 py-3 rounded-2xl bg-gradient-to-r from-[#7654C8] to-[#5638A1] hover:from-[#6746B9] hover:to-[#4D347F] disabled:opacity-60 text-white font-semibold text-sm shadow-md shadow-[#7654C8]/25 transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze'}
          </button>
        </form>

        {/* Quick Select Saved KOLs */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#85809A] font-medium mr-1">Contoh cepat:</span>
          {kols.slice(0, 5).map((k) => (
            <button
              key={k.id}
              type="button"
              onClick={() => {
                setQuery(k.username);
                runAnalysis(k.username);
              }}
              className={`px-3 py-1.5 rounded-xl font-medium transition-colors cursor-pointer ${
                activeKol.id === k.id
                  ? 'bg-[#7654C8] text-white'
                  : 'bg-[#F4F0FF] hover:bg-[#E9E1FA] text-[#4D347F]'
              }`}
            >
              {k.username}
            </button>
          ))}
        </div>
      </div>

      {/* Loading Animation with Koala Mascot */}
      {isAnalyzing ? (
        <div className="glass-surface rounded-3xl p-12 flex flex-col items-center justify-center text-center min-h-[380px]">
          <div className="animate-bounce mb-3">
            <KoalaPortrait variant="friendly" className="w-28 h-28" />
          </div>
          <h3 className="font-display font-bold text-xl text-[#241B3D]">
            Menganalisis Performa {query}...
          </h3>
          <p className="text-sm text-[#85809A] mt-1 max-w-md">
            Koala FindMyKOL sedang menghitung engagement rate, total interaksi, dan tren performa konten berdasarkan data simulasi.
          </p>
          <div className="w-56 h-2 rounded-full bg-[#E9E1FA] overflow-hidden mt-6">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#7654C8] to-[#9E7EEB] animate-pulse" />
          </div>
        </div>
      ) : (
        <>
          {/* Influencer Profile Header + 5 Metrics */}
          <div className="glass-surface rounded-3xl p-6 sm:p-7">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E9E1FA]">
              <div className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-2xl text-white font-display font-bold text-xl flex items-center justify-center shrink-0 shadow-md"
                  style={{
                    background: `linear-gradient(135deg, ${activeKol.avatarColors[0]}, ${activeKol.avatarColors[1]})`,
                  }}
                >
                  {activeKol.avatarInitials}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display font-bold text-xl sm:text-2xl text-[#241B3D]">
                      {activeKol.username}
                    </h2>
                    {activeKol.verified && <BadgeCheck className="w-5 h-5 text-[#7654C8]" />}
                  </div>
                  <p className="text-sm text-[#85809A]">
                    {activeKol.name} · {activeKol.platform} · {activeKol.category}
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#85809A]">
                Data simulasi performa historis 30 hari terakhir
              </p>
            </div>

            {/* 5 Performance Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pt-6">
              {[
                { label: 'Total Followers', value: activeKol.followersLabel, icon: Users },
                { label: 'Total Likes', value: activeKol.totalLikesLabel, icon: ThumbsUp },
                { label: 'Total Comments', value: activeKol.totalCommentsLabel, icon: MessageCircle },
                { label: 'Total Views', value: activeKol.totalViewsLabel, icon: Eye },
                { label: 'Engagement Rate', value: `${activeKol.engagementRate}%`, icon: TrendingUp, accent: true },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <div
                    key={m.label}
                    className="rounded-2xl bg-white/60 border border-[#E9E1FA] p-4"
                  >
                    <div className="flex items-center justify-between text-[#85809A] mb-2">
                      <span className="text-xs font-medium">{m.label}</span>
                      <Icon className="w-4 h-4 text-[#7654C8]" />
                    </div>
                    <p
                      className={`font-display font-bold text-2xl tabular-nums ${
                        m.accent ? 'text-[#7654C8]' : 'text-[#241B3D]'
                      }`}
                    >
                      {m.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Content Performance Chart + Likes Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 glass-surface rounded-3xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#241B3D]">
                    Content Performance
                  </h3>
                  <p className="text-xs text-[#85809A]">
                    Perkembangan performa konten {activeKol.username} per periode unggahan
                  </p>
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F4F0FF] border border-[#E9E1FA]">
                  <button
                    type="button"
                    onClick={() => setChartMetric('engagementRate')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      chartMetric === 'engagementRate'
                        ? 'bg-[#7654C8] text-white'
                        : 'text-[#4D347F] hover:bg-white/60'
                    }`}
                  >
                    Engagement Rate
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartMetric('views')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      chartMetric === 'views'
                        ? 'bg-[#7654C8] text-white'
                        : 'text-[#4D347F] hover:bg-white/60'
                    }`}
                  >
                    Views
                  </button>
                </div>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={activeKol.performanceTrend}>
                    <defs>
                      <linearGradient id="perfChartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7654C8" stopOpacity={0.38} />
                        <stop offset="95%" stopColor="#7654C8" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E9E1FA" />
                    <XAxis dataKey="date" tick={{ fill: '#85809A', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis
                      tick={{ fill: '#85809A', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => (chartMetric === 'engagementRate' ? `${v}%` : formatCompactNumber(v))}
                    />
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
                      dataKey={chartMetric}
                      name={chartMetric === 'engagementRate' ? 'Engagement Rate (%)' : 'Total Views'}
                      stroke="#7654C8"
                      strokeWidth={2.5}
                      fill="url(#perfChartGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Likes per Period Bar Chart */}
            <div className="lg:col-span-4 glass-surface rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-display font-bold text-lg text-[#241B3D]">
                  Distribusi Likes Konten
                </h3>
                <p className="text-xs text-[#85809A] mb-4">
                  Rata-rata likes per konten: <strong className="text-[#241B3D] tabular-nums">{formatCompactNumber(activeKol.avgLikes)}</strong>
                </p>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activeKol.performanceTrend}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E9E1FA" vertical={false} />
                      <XAxis dataKey="date" tick={{ fill: '#85809A', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <YAxis
                        tick={{ fill: '#85809A', fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(v) => formatCompactNumber(v)}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255,255,255,0.95)',
                          borderRadius: '14px',
                          border: '1px solid #E9E1FA',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="likes" name="Likes" fill="#9E7EEB" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E9E1FA] flex items-center justify-between text-xs">
                <span className="text-[#85809A]">Rata-rata Komentar</span>
                <span className="font-mono font-semibold text-[#4D347F] tabular-nums">
                  {activeKol.avgComments.toLocaleString('id-ID')} / post
                </span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
