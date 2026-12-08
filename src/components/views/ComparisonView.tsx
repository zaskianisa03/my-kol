import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Plus, X, Bookmark } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { KolProfile } from '../../types';
import { formatCompactNumber } from '../../data/mockKols';

interface ComparisonViewProps {
  kols: KolProfile[];
  shortlistIds: string[];
  onToggleShortlist: (kolId: string) => void;
}

type CampaignGoal = 'awareness' | 'conversion' | 'community';

export const ComparisonView: React.FC<ComparisonViewProps> = ({
  kols,
  shortlistIds,
  onToggleShortlist,
}) => {
  const initialSelected = useMemo(() => {
    if (shortlistIds.length >= 2) return shortlistIds.slice(0, 3);
    return [kols[0].id, kols[1].id, kols[2].id];
  }, [kols, shortlistIds]);

  const [selectedIds, setSelectedIds] = useState<string[]>(initialSelected);
  const [goal, setGoal] = useState<CampaignGoal>('conversion');

  const comparedKols = selectedIds
    .map((id) => kols.find((k) => k.id === id))
    .filter((k): k is KolProfile => Boolean(k));

  const handleSlotChange = (index: number, newId: string) => {
    setSelectedIds((prev) => {
      const next = [...prev];
      next[index] = newId;
      return next;
    });
  };

  const addThirdSlot = () => {
    const unused = kols.find((k) => !selectedIds.includes(k.id));
    if (unused && selectedIds.length < 3) {
      setSelectedIds((prev) => [...prev, unused.id]);
    }
  };

  const removeSlot = (index: number) => {
    if (selectedIds.length <= 2) return;
    setSelectedIds((prev) => prev.filter((_, idx) => idx !== index));
  };

  const loadFromShortlist = () => {
    if (shortlistIds.length >= 2) {
      setSelectedIds(shortlistIds.slice(0, 3));
    }
  };

  const bestFitKol = useMemo(() => {
    if (comparedKols.length === 0) return null;
    return comparedKols.reduce((best, curr) =>
      curr.campaignFit[goal] > best.campaignFit[goal] ? curr : best
    );
  }, [comparedKols, goal]);

  const chartData = comparedKols.map((k) => ({
    name: k.username,
    'Engagement (%)': Number((k.engagementRate * 10).toFixed(1)), // scaled x10 for visual comparison alongside 0-100 scores
    'Authenticity': k.authenticityScore,
    'Campaign Fit': k.campaignFit[goal],
  }));

  return (
    <div className="space-y-6">
      {/* Configuration Header */}
      <div className="glass-surface rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-lg text-[#241B3D]">
              Matching & Comparison
            </h2>
            <p className="text-xs text-[#85809A]">
              Bandingkan hingga 3 influencer berdasarkan performa, autentisitas, dan kesesuaian tujuan kampanye.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {shortlistIds.length >= 2 && (
              <button
                type="button"
                onClick={loadFromShortlist}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F4F0FF] hover:bg-[#E9E1FA] text-xs font-semibold text-[#4D347F] cursor-pointer"
              >
                <Bookmark className="w-3.5 h-3.5 text-[#7654C8]" />
                Muat dari Shortlist
              </button>
            )}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F4F0FF] border border-[#E9E1FA]">
              {(
                [
                  { id: 'awareness', label: 'Brand Awareness' },
                  { id: 'conversion', label: 'Conversion' },
                  { id: 'community', label: 'Community' },
                ] as const
              ).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGoal(g.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    goal === g.id
                      ? 'bg-[#7654C8] text-white'
                      : 'text-[#4D347F] hover:bg-white/70'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* KOL Slot Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
          {selectedIds.map((selectedId, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <div className="flex-1">
                <label className="block text-[11px] font-semibold text-[#85809A] mb-1">
                  Kandidat {idx + 1}
                </label>
                <select
                  value={selectedId}
                  onChange={(e) => handleSlotChange(idx, e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-white/85 border border-[#E9E1FA] text-xs font-semibold text-[#241B3D] focus:outline-none focus:ring-2 focus:ring-[#7654C8]/35"
                >
                  {kols.map((k) => (
                    <option key={k.id} value={k.id}>
                      {k.username} · {k.platform} ({k.followersLabel})
                    </option>
                  ))}
                </select>
              </div>
              {selectedIds.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeSlot(idx)}
                  className="mt-5 p-2 rounded-xl bg-white/75 border border-[#E9E1FA] text-[#85809A] hover:text-rose-600 cursor-pointer"
                  aria-label="Hapus kandidat perbandingan"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}

          {selectedIds.length < 3 && (
            <div className="flex items-end">
              <button
                type="button"
                onClick={addThirdSlot}
                className="w-full py-2.5 px-4 rounded-xl border border-dashed border-[#7654C8]/45 bg-[#F4F0FF]/50 hover:bg-[#F4F0FF] text-xs font-semibold text-[#7654C8] inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Tambah Kandidat ke-3
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Top Recommendation Strip */}
      {bestFitKol && (
        <div className="glass-surface-soft rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#7654C8] text-white flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#4D347F]">
                Rekomendasi Terbaik untuk Tujuan{' '}
                {goal === 'awareness' ? 'Brand Awareness' : goal === 'conversion' ? 'Conversion' : 'Community'}
              </p>
              <p className="text-sm font-bold text-[#241B3D]">
                {bestFitKol.username} — Kesesuaian Kampanye {bestFitKol.campaignFit[goal]}% · Authenticity {bestFitKol.authenticityScore}%
              </p>
            </div>
          </div>
          {!shortlistIds.includes(bestFitKol.id) && (
            <button
              type="button"
              onClick={() => onToggleShortlist(bestFitKol.id)}
              className="px-4 py-2 rounded-xl bg-[#7654C8] hover:bg-[#4D347F] text-white text-xs font-semibold cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              Simpan ke Shortlist
            </button>
          )}
        </div>
      )}

      {/* Comparison Cards */}
      <div className={`grid grid-cols-1 ${comparedKols.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'} gap-5`}>
        {comparedKols.map((kol) => {
          const isBest = bestFitKol?.id === kol.id;
          return (
            <div
              key={kol.id}
              className={`glass-surface rounded-3xl p-6 flex flex-col justify-between ${
                isBest ? 'ring-2 ring-[#7654C8]/45' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-12 h-12 rounded-2xl text-white font-display font-bold text-sm flex items-center justify-center shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${kol.avatarColors[0]}, ${kol.avatarColors[1]})`,
                      }}
                    >
                      {kol.avatarInitials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-base text-[#241B3D] truncate">
                        {kol.username}
                      </h3>
                      <p className="text-xs text-[#85809A] truncate">
                        {kol.platform} · {kol.category}
                      </p>
                    </div>
                  </div>

                  {isBest && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#7654C8] shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      Best Fit
                    </span>
                  )}
                </div>

                {/* Comparison Metrics List */}
                <div className="divide-y divide-[#E9E1FA] text-sm">
                  <div className="py-2.5 flex justify-between items-center">
                    <span className="text-xs text-[#85809A]">Jumlah Followers</span>
                    <span className="font-display font-bold text-[#241B3D] tabular-nums">{kol.followersLabel}</span>
                  </div>
                  <div className="py-2.5 flex justify-between items-center">
                    <span className="text-xs text-[#85809A]">Engagement Rate</span>
                    <span className="font-display font-bold text-[#7654C8] tabular-nums">{kol.engagementRate}%</span>
                  </div>
                  <div className="py-2.5 flex justify-between items-center">
                    <span className="text-xs text-[#85809A]">Rata-rata Likes</span>
                    <span className="font-display font-bold text-[#241B3D] tabular-nums">
                      {formatCompactNumber(kol.avgLikes)}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between items-center">
                    <span className="text-xs text-[#85809A]">Rata-rata Comments</span>
                    <span className="font-display font-bold text-[#241B3D] tabular-nums">
                      {kol.avgComments.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between items-center">
                    <span className="text-xs text-[#85809A]">Audience Authenticity</span>
                    <span className="font-display font-bold text-emerald-600 tabular-nums">
                      {kol.authenticityScore}%
                    </span>
                  </div>
                  <div className="py-3">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-xs font-semibold text-[#4D347F]">Estimasi Kesesuaian Kampanye</span>
                      <span className="font-display font-bold text-[#7654C8] tabular-nums">
                        {kol.campaignFit[goal]}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#E9E1FA] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#7654C8] to-[#9E7EEB]"
                        style={{ width: `${kol.campaignFit[goal]}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Visual Comparison Chart */}
      <div className="glass-surface rounded-3xl p-6">
        <div className="mb-4">
          <h3 className="font-display font-bold text-lg text-[#241B3D]">
            Grafik Perbandingan Skor KOL
          </h3>
          <p className="text-xs text-[#85809A]">
            Perbandingan indeks Engagement (skala ×10), Audience Authenticity (%), dan Campaign Fit (%)
          </p>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E9E1FA" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#241B3D', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: '#85809A', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  borderRadius: '14px',
                  border: '1px solid #E9E1FA',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="Engagement (%)" name="Engagement Index (ER×10)" fill="#A78BFA" radius={[8, 8, 0, 0]} />
              <Bar dataKey="Authenticity" name="Audience Authenticity (%)" fill="#7654C8" radius={[8, 8, 0, 0]} />
              <Bar dataKey="Campaign Fit" name="Campaign Match Fit (%)" fill="#4D347F" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
