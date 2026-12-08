import React from 'react';
import { Users, ShieldCheck, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { KolProfile } from '../../types';

interface FakeAudienceDetectionViewProps {
  kols: KolProfile[];
  activeKol: KolProfile;
  onSelectKol: (kol: KolProfile) => void;
}

export const FakeAudienceDetectionView: React.FC<FakeAudienceDetectionViewProps> = ({
  kols,
  activeKol,
  onSelectKol,
}) => {
  const donutData = [
    { name: 'Authentic Audience', value: activeKol.authenticPercentage, color: '#7654C8' },
    { name: 'Suspicious Audience', value: activeKol.suspiciousPercentage, color: '#DCD2F5' },
  ];

  const riskLabel =
    activeKol.authenticitySignals.botPatternRisk === 'Low'
      ? 'Risiko Rendah'
      : activeKol.authenticitySignals.botPatternRisk === 'Moderate'
      ? 'Risiko Sedang'
      : 'Perlu Evaluasi Lanjut';

  return (
    <div className="space-y-6">
      {/* Influencer Selector */}
      <div className="glass-surface rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-lg text-[#241B3D]">
            Fake Audience Detection — {activeKol.username}
          </h2>
          <p className="text-xs text-[#85809A]">
            Evaluasi proporsi pengikut autentik dibandingkan indikasi akun mencurigakan.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="fake-kol-select" className="text-xs font-semibold text-[#4D347F] whitespace-nowrap">
            Pilih Influencer:
          </label>
          <select
            id="fake-kol-select"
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

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-surface rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#85809A] mb-2">
            <span>Total Followers</span>
            <Users className="w-4 h-4 text-[#7654C8]" />
          </div>
          <p className="font-display font-bold text-2xl sm:text-3xl text-[#241B3D] tabular-nums">
            {activeKol.followersLabel}
          </p>
        </div>

        <div className="glass-surface rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#85809A] mb-2">
            <span>Authentic Audience</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="font-display font-bold text-2xl sm:text-3xl text-emerald-600 tabular-nums">
            {activeKol.authenticPercentage}%
          </p>
        </div>

        <div className="glass-surface rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#85809A] mb-2">
            <span>Suspicious Audience</span>
            <AlertCircle className="w-4 h-4 text-rose-500" />
          </div>
          <p className="font-display font-bold text-2xl sm:text-3xl text-rose-500 tabular-nums">
            {activeKol.suspiciousPercentage}%
          </p>
        </div>

        <div className="glass-surface rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#85809A] mb-2">
            <span>Authenticity Score</span>
            <ShieldCheck className="w-4 h-4 text-[#7654C8]" />
          </div>
          <p className="font-display font-bold text-2xl sm:text-3xl text-[#7654C8] tabular-nums">
            {activeKol.authenticityScore}/100
          </p>
        </div>
      </div>

      {/* Donut Chart & Progress Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 glass-surface rounded-3xl p-6 flex flex-col items-center justify-between">
          <div className="w-full text-left">
            <h3 className="font-display font-bold text-lg text-[#241B3D]">
              Perbandingan Kualitas Audiens
            </h3>
            <p className="text-xs text-[#85809A]">Estimasi persentase autentik vs mencurigakan</p>
          </div>

          <div className="relative w-full h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={64}
                  outerRadius={94}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {donutData.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value}%`, 'Persentase']}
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
              <span className="font-display font-bold text-2xl text-[#241B3D] tabular-nums">
                {activeKol.authenticPercentage}%
              </span>
              <span className="text-[11px] font-medium text-[#85809A]">Authentic</span>
            </div>
          </div>

          <div className="w-full flex items-center justify-around pt-4 border-t border-[#E9E1FA] text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#7654C8]" />
              <span className="text-[#241B3D] font-medium">Authentic ({activeKol.authenticPercentage}%)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#DCD2F5]" />
              <span className="text-[#85809A] font-medium">Suspicious ({activeKol.suspiciousPercentage}%)</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 glass-surface rounded-3xl p-6 flex flex-col justify-between space-y-6">
          <div>
            <h3 className="font-display font-bold text-lg text-[#241B3D] mb-4">
              Indikator Kualitas & Pola Pengikut
            </h3>

            {/* Progress Indicators */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <span className="text-[#241B3D]">Authentic Audience Percentage</span>
                  <span className="text-[#7654C8] tabular-nums">{activeKol.authenticPercentage}%</span>
                </div>
                <div className="h-3 w-full rounded-full bg-[#E9E1FA] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#7654C8] to-[#9E7EEB] transition-all duration-500"
                    style={{ width: `${activeKol.authenticPercentage}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <span className="text-[#241B3D]">Suspicious Audience Percentage</span>
                  <span className="text-rose-500 tabular-nums">{activeKol.suspiciousPercentage}%</span>
                </div>
                <div className="h-3 w-full rounded-full bg-[#E9E1FA] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-rose-400 transition-all duration-500"
                    style={{ width: `${activeKol.suspiciousPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Diagnostic Signals */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-[#E9E1FA]">
              <div className="rounded-2xl bg-white/65 border border-[#E9E1FA] p-3.5">
                <p className="text-[11px] font-medium text-[#85809A]">Pola Pertumbuhan</p>
                <p className="text-xs font-semibold text-[#241B3D] mt-1">
                  {activeKol.authenticitySignals.growthConsistency}
                </p>
              </div>
              <div className="rounded-2xl bg-white/65 border border-[#E9E1FA] p-3.5">
                <p className="text-[11px] font-medium text-[#85809A]">Kualitas Komentar</p>
                <p className="text-xs font-semibold text-[#241B3D] mt-1">
                  {activeKol.authenticitySignals.commentQuality}
                </p>
              </div>
              <div className="rounded-2xl bg-white/65 border border-[#E9E1FA] p-3.5">
                <p className="text-[11px] font-medium text-[#85809A]">Indikasi Pola Bot</p>
                <p className="text-xs font-semibold text-[#4D347F] mt-1">
                  {riskLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Required Simulation Note */}
          <div className="rounded-2xl bg-[#F4F0FF] border border-[#E9E1FA] p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#7654C8] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-[#4D347F]">Catatan Metodologi</p>
              <p className="text-xs sm:text-sm text-[#241B3D]/85 mt-0.5 leading-relaxed">
                Hasil analisis merupakan estimasi berdasarkan data simulasi dan pola audiens, bukan hasil verifikasi identitas pengikut secara langsung.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
