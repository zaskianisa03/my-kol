import React, { useState } from 'react';
import { Download, CheckCircle2, FileText, ShieldCheck, BarChart3, MessageSquareHeart } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { KolProfile } from '../../types';
import { formatCompactNumber } from '../../data/mockKols';

interface ReportsViewProps {
  kols: KolProfile[];
  activeKol: KolProfile;
  onSelectKol: (kol: KolProfile) => void;
  onLogReportDownload: (kol: KolProfile) => void;
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  kols,
  activeKol,
  onSelectKol,
  onLogReportDownload,
}) => {
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  const handleDownloadPdf = () => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });

    // Soft Lavender Header Banner
    doc.setFillColor(77, 52, 127);
    doc.rect(0, 0, 595, 95, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.text('FindMyKOL — Influencer Evaluation Report', 44, 48);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text('Your KOL, Your Call. · Laporan Analisis Data Simulasi', 44, 70);

    // Influencer Identity Block
    doc.setTextColor(36, 27, 61);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(`Profil KOL: ${activeKol.username} (${activeKol.name})`, 44, 136);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(100, 95, 125);
    doc.text(
      `Platform: ${activeKol.platform}  |  Kategori: ${activeKol.category}  |  Lokasi: ${activeKol.location}`,
      44,
      156
    );
    doc.text(`Demografi Audiens: ${activeKol.audienceDemographic}`, 44, 174);

    // Section 1: Performance Statistics
    doc.setDrawColor(233, 225, 250);
    doc.setFillColor(248, 247, 252);
    doc.roundedRect(44, 198, 507, 118, 10, 10, 'FD');

    doc.setTextColor(77, 52, 127);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('1. Statistik Performa Influencer', 62, 224);

    doc.setTextColor(36, 27, 61);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text(`Total Followers: ${activeKol.followersLabel}`, 62, 250);
    doc.text(`Engagement Rate: ${activeKol.engagementRate}%`, 260, 250);
    doc.text(`Total Likes: ${activeKol.totalLikesLabel}`, 62, 272);
    doc.text(`Total Comments: ${activeKol.totalCommentsLabel}`, 260, 272);
    doc.text(`Total Views: ${activeKol.totalViewsLabel}`, 62, 294);
    doc.text(`Rata-rata Likes / Post: ${formatCompactNumber(activeKol.avgLikes)}`, 260, 294);

    // Section 2: Sentiment Analysis
    doc.setFillColor(248, 247, 252);
    doc.roundedRect(44, 336, 507, 108, 10, 10, 'FD');

    doc.setTextColor(77, 52, 127);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('2. Hasil Sentiment Analysis', 62, 362);

    doc.setTextColor(36, 27, 61);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text(`Total Komentar Dianalisis: ${activeKol.sentiment.totalAnalyzedLabel}`, 62, 388);
    doc.text(`Positive Sentiment: ${activeKol.sentiment.positivePct}%`, 62, 410);
    doc.text(`Negative Sentiment: ${activeKol.sentiment.negativePct}%`, 230, 410);
    doc.text(`Neutral Sentiment: ${activeKol.sentiment.neutralPct}%`, 400, 410);

    // Section 3: Audience Authenticity
    doc.setFillColor(248, 247, 252);
    doc.roundedRect(44, 464, 507, 136, 10, 10, 'FD');

    doc.setTextColor(77, 52, 127);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('3. Hasil Audience Authenticity', 62, 490);

    doc.setTextColor(36, 27, 61);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text(`Audience Authenticity Score: ${activeKol.authenticityScore}/100`, 62, 516);
    doc.text(`Authentic Audience: ${activeKol.authenticPercentage}%`, 62, 538);
    doc.text(`Suspicious Audience: ${activeKol.suspiciousPercentage}%`, 260, 538);
    doc.text(`Pola Pertumbuhan: ${activeKol.authenticitySignals.growthConsistency}`, 62, 560);
    doc.text(`Kualitas Komentar: ${activeKol.authenticitySignals.commentQuality}`, 62, 580);

    // Footer Disclaimer
    doc.setTextColor(133, 128, 154);
    doc.setFontSize(9.5);
    const disclaimer =
      'Catatan: Hasil analisis merupakan estimasi berdasarkan data simulasi dan pola audiens, bukan hasil verifikasi identitas pengikut secara langsung.';
    doc.text(doc.splitTextToSize(disclaimer, 507), 44, 640);
    doc.text(`Dicetak melalui FindMyKOL pada ${new Date().toLocaleDateString('id-ID')}`, 44, 680);

    const safeName = activeKol.username.replace(/[^a-zA-Z0-9._-]/g, '');
    doc.save(`FindMyKOL_Report_${safeName}.pdf`);

    onLogReportDownload(activeKol);
    setDownloadedNotice(true);
    setTimeout(() => setDownloadedNotice(false), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="glass-surface rounded-3xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-lg text-[#241B3D]">
            Laporan Ringkasan Evaluasi KOL
          </h2>
          <p className="text-xs text-[#85809A]">
            Pilih influencer untuk meninjau laporan lengkap dan unduh dalam format PDF.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={activeKol.id}
            onChange={(e) => {
              const found = kols.find((k) => k.id === e.target.value);
              if (found) onSelectKol(found);
            }}
            className="px-3.5 py-2.5 rounded-xl bg-white/85 border border-[#E9E1FA] text-xs font-semibold text-[#241B3D] focus:outline-none focus:ring-2 focus:ring-[#7654C8]/35"
          >
            {kols.map((k) => (
              <option key={k.id} value={k.id}>
                {k.username} ({k.platform})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#7654C8] to-[#5638A1] hover:from-[#6746B9] hover:to-[#4D347F] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[#7654C8]/25 transition-all cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Download Report (PDF)
          </button>
        </div>
      </div>

      {downloadedNotice && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-emerald-700">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>
            Laporan PDF untuk <strong>{activeKol.username}</strong> berhasil dibuat dan diunduh.
          </span>
        </div>
      )}

      {/* Report Document Preview */}
      <div className="glass-surface rounded-3xl p-6 sm:p-9 space-y-8">
        {/* Document Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E9E1FA]">
          <div className="flex items-center gap-4">
            <div
              className="w-15 h-15 rounded-2xl text-white font-display font-bold text-lg flex items-center justify-center shrink-0"
              style={{
                background: `linear-gradient(135deg, ${activeKol.avatarColors[0]}, ${activeKol.avatarColors[1]})`,
              }}
            >
              {activeKol.avatarInitials}
            </div>
            <div>
              <p className="text-xs font-semibold text-[#7654C8] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                Summary Report
              </p>
              <h3 className="font-display font-bold text-2xl text-[#241B3D]">
                {activeKol.username} · {activeKol.name}
              </h3>
              <p className="text-xs text-[#85809A]">
                {activeKol.platform} · {activeKol.category} · {activeKol.audienceDemographic}
              </p>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs text-[#85809A]">Tanggal Laporan</p>
            <p className="font-mono text-xs font-semibold text-[#241B3D]">
              {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Ringkasan Eksekutif */}
        <div>
          <h4 className="font-display font-bold text-base text-[#241B3D] mb-2">
            Ringkasan Hasil Analisis Influencer
          </h4>
          <p className="text-sm text-[#85809A] leading-relaxed">
            Berikut adalah ringkasan hasil analisis influencer <strong className="text-[#241B3D]">{activeKol.username}</strong> pada periode evaluasi terakhir. Profil ini memiliki tingkat engagement sebesar{' '}
            <strong className="text-[#7654C8]">{activeKol.engagementRate}%</strong> dengan sentimen komentar positif{' '}
            <strong className="text-emerald-600">{activeKol.sentiment.positivePct}%</strong> dan skor estimasi autentisitas audiens{' '}
            <strong className="text-[#4D347F]">{activeKol.authenticityScore}/100</strong>.
          </p>
        </div>

        {/* 3 Report Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Performance Stats */}
          <div className="rounded-2xl bg-white/65 border border-[#E9E1FA] p-5 space-y-3">
            <div className="flex items-center gap-2 text-[#7654C8] font-display font-bold text-sm">
              <BarChart3 className="w-4 h-4" />
              <span>Statistik Performa</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#85809A]">Total Followers</span>
                <span className="font-bold text-[#241B3D] tabular-nums">{activeKol.followersLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#85809A]">Engagement Rate</span>
                <span className="font-bold text-[#7654C8] tabular-nums">{activeKol.engagementRate}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#85809A]">Total Likes</span>
                <span className="font-bold text-[#241B3D] tabular-nums">{activeKol.totalLikesLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#85809A]">Total Views</span>
                <span className="font-bold text-[#241B3D] tabular-nums">{activeKol.totalViewsLabel}</span>
              </div>
            </div>
          </div>

          {/* Sentiment Stats */}
          <div className="rounded-2xl bg-white/65 border border-[#E9E1FA] p-5 space-y-3">
            <div className="flex items-center gap-2 text-[#7654C8] font-display font-bold text-sm">
              <MessageSquareHeart className="w-4 h-4" />
              <span>Hasil Sentiment Analysis</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#85809A]">Komentar Dianalisis</span>
                <span className="font-bold text-[#241B3D] tabular-nums">{activeKol.sentiment.totalAnalyzedLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#85809A]">Positive Sentiment</span>
                <span className="font-bold text-emerald-600 tabular-nums">{activeKol.sentiment.positivePct}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#85809A]">Negative Sentiment</span>
                <span className="font-bold text-rose-500 tabular-nums">{activeKol.sentiment.negativePct}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#85809A]">Neutral Sentiment</span>
                <span className="font-bold text-[#7654C8] tabular-nums">{activeKol.sentiment.neutralPct}%</span>
              </div>
            </div>
          </div>

          {/* Authenticity Stats */}
          <div className="rounded-2xl bg-white/65 border border-[#E9E1FA] p-5 space-y-3">
            <div className="flex items-center gap-2 text-[#7654C8] font-display font-bold text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>Audience Authenticity</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#85809A]">Authenticity Score</span>
                <span className="font-bold text-[#4D347F] tabular-nums">{activeKol.authenticityScore}/100</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#85809A]">Authentic Audience</span>
                <span className="font-bold text-emerald-600 tabular-nums">{activeKol.authenticPercentage}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#85809A]">Suspicious Audience</span>
                <span className="font-bold text-rose-500 tabular-nums">{activeKol.suspiciousPercentage}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#85809A]">Indikasi Risiko Bot</span>
                <span className="font-bold text-[#241B3D]">{activeKol.authenticitySignals.botPatternRisk}</span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-[#85809A] pt-4 border-t border-[#E9E1FA]">
          Catatan: Seluruh metrik laporan bersumber dari data simulasi internal FindMyKOL untuk keperluan evaluasi dan presentasi strategi kampanye.
        </p>
      </div>
    </div>
  );
};
