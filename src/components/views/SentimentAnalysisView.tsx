import React, { useState } from 'react';
import { MessageSquare, Smile, Frown, Meh } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { KolProfile } from '../../types';

interface SentimentAnalysisViewProps {
  kols: KolProfile[];
  activeKol: KolProfile;
  onSelectKol: (kol: KolProfile) => void;
}

const SENTIMENT_COLORS = {
  positive: '#4ADE80', // Soft Mint Green
  negative: '#FB7185', // Soft Coral Rose
  neutral: '#A78BFA',  // Soft Lavender Periwinkle
};

export const SentimentAnalysisView: React.FC<SentimentAnalysisViewProps> = ({
  kols,
  activeKol,
  onSelectKol,
}) => {
  const [commentFilter, setCommentFilter] = useState<'all' | 'positive' | 'negative' | 'neutral'>('all');

  const chartData = [
    { name: 'Positive', value: activeKol.sentiment.positivePct, color: SENTIMENT_COLORS.positive },
    { name: 'Negative', value: activeKol.sentiment.negativePct, color: SENTIMENT_COLORS.negative },
    { name: 'Neutral', value: activeKol.sentiment.neutralPct, color: SENTIMENT_COLORS.neutral },
  ];

  const filteredComments = activeKol.sentiment.samples.filter(
    (c) => commentFilter === 'all' || c.sentiment === commentFilter
  );

  return (
    <div className="space-y-6">
      {/* Influencer Selector Header */}
      <div className="glass-surface rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-lg text-[#241B3D]">
            Analisis Sentimen Audiens — {activeKol.username}
          </h2>
          <p className="text-xs text-[#85809A]">
            Klasifikasi respons komentar audiens berdasarkan data simulasi konten terbaru.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sentiment-kol-select" className="text-xs font-semibold text-[#4D347F] whitespace-nowrap">
            Pilih Influencer:
          </label>
          <select
            id="sentiment-kol-select"
            value={activeKol.id}
            onChange={(e) => {
              const found = kols.find((k) => k.id === e.target.value);
              if (found) onSelectKol(found);
            }}
            className="px-3.5 py-2 rounded-xl bg-white/85 border border-[#E9E1FA] text-xs font-semibold text-[#241B3D] focus:outline-none focus:ring-2 focus:ring-[#7654C8]/35"
          >
            {kols.map((k) => (
              <option key={k.id} value={k.id}>
                {k.username} ({k.platform})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-surface rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#85809A] mb-2">
            <span>Total Komentar Dianalisis</span>
            <MessageSquare className="w-4 h-4 text-[#7654C8]" />
          </div>
          <p className="font-display font-bold text-2xl sm:text-3xl text-[#241B3D] tabular-nums">
            {activeKol.sentiment.totalAnalyzedLabel}
          </p>
        </div>

        <div className="glass-surface rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#85809A] mb-2">
            <span>Positive Sentiment</span>
            <Smile className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="font-display font-bold text-2xl sm:text-3xl text-emerald-600 tabular-nums">
            {activeKol.sentiment.positivePct}%
          </p>
        </div>

        <div className="glass-surface rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#85809A] mb-2">
            <span>Negative Sentiment</span>
            <Frown className="w-4 h-4 text-rose-500" />
          </div>
          <p className="font-display font-bold text-2xl sm:text-3xl text-rose-500 tabular-nums">
            {activeKol.sentiment.negativePct}%
          </p>
        </div>

        <div className="glass-surface rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#85809A] mb-2">
            <span>Neutral Sentiment</span>
            <Meh className="w-4 h-4 text-[#7654C8]" />
          </div>
          <p className="font-display font-bold text-2xl sm:text-3xl text-[#7654C8] tabular-nums">
            {activeKol.sentiment.neutralPct}%
          </p>
        </div>
      </div>

      {/* Donut Chart + Sample Comments */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Donut Chart */}
        <div className="lg:col-span-5 glass-surface rounded-3xl p-6 flex flex-col items-center justify-between">
          <div className="w-full text-left mb-2">
            <h3 className="font-display font-bold text-lg text-[#241B3D]">
              Distribusi Sentimen
            </h3>
            <p className="text-xs text-[#85809A]">Proporsi kategori komentar audiens</p>
          </div>

          <div className="relative w-full h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={64}
                  outerRadius={94}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value}%`, 'Proporsi']}
                  contentStyle={{
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    borderRadius: '14px',
                    border: '1px solid #E9E1FA',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="font-display font-bold text-3xl text-[#241B3D] tabular-nums">
                {activeKol.sentiment.positivePct}%
              </span>
              <span className="text-[11px] font-medium text-[#85809A]">Positive</span>
            </div>
          </div>

          <div className="w-full grid grid-cols-3 gap-3 pt-4 border-t border-[#E9E1FA] text-center">
            {chartData.map((item) => (
              <div key={item.name}>
                <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#85809A]">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span>{item.name}</span>
                </div>
                <p className="font-display font-bold text-sm text-[#241B3D] mt-0.5 tabular-nums">
                  {item.value}%
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Example Comments */}
        <div className="lg:col-span-7 glass-surface rounded-3xl p-6 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="font-display font-bold text-lg text-[#241B3D]">
                Contoh Komentar Audiens
              </h3>
              <p className="text-xs text-[#85809A]">Sampel komentar representatif per kategori sentimen</p>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F4F0FF] border border-[#E9E1FA]">
              {(['all', 'positive', 'negative', 'neutral'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCommentFilter(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                    commentFilter === tab
                      ? 'bg-[#7654C8] text-white'
                      : 'text-[#4D347F] hover:bg-white/60'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 flex-1">
            {filteredComments.map((comment) => {
              const labelMap = {
                positive: { text: 'Positive', colorClass: 'text-emerald-700', bgClass: 'bg-emerald-50/80 border-emerald-200/70' },
                negative: { text: 'Negative', colorClass: 'text-rose-700', bgClass: 'bg-rose-50/80 border-rose-200/70' },
                neutral: { text: 'Neutral', colorClass: 'text-[#4D347F]', bgClass: 'bg-[#F4F0FF]/85 border-[#E9E1FA]' },
              }[comment.sentiment];

              return (
                <div
                  key={comment.id}
                  className={`rounded-2xl border p-4 transition-all ${labelMap.bgClass}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-[#241B3D]">
                      {comment.author}
                    </span>
                    <span className={`text-xs font-semibold ${labelMap.colorClass}`}>
                      {labelMap.text} · {comment.likes} likes
                    </span>
                  </div>
                  <p className="text-sm text-[#241B3D]/90 leading-relaxed">
                    "{comment.text}"
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
