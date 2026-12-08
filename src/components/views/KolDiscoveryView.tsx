import React, { useMemo, useState } from 'react';
import {
  Search,
  Bookmark,
  BookmarkCheck,
  Eye,
  Info,
  RotateCcw,
  BadgeCheck,
  X,
  ArrowRight,
} from 'lucide-react';
import { AppView, CategoryType, KolProfile, PlatformType } from '../../types';
import { KoalaPortrait } from '../KoalaMascot';

interface KolDiscoveryViewProps {
  kols: KolProfile[];
  shortlistIds: string[];
  onToggleShortlist: (kolId: string) => void;
  onSelectKolAndNavigate: (kolId: string, view: AppView) => void;
}

export const KolDiscoveryView: React.FC<KolDiscoveryViewProps> = ({
  kols,
  shortlistIds,
  onToggleShortlist,
  onSelectKolAndNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<'All' | PlatformType>('All');
  const [followerFilter, setFollowerFilter] = useState<'all' | 'micro' | 'macro' | 'mega'>('all');
  const [minEngagement, setMinEngagement] = useState<number>(0);
  const [categoryFilter, setCategoryFilter] = useState<'All' | CategoryType>('All');
  const [demographicFilter, setDemographicFilter] = useState<string>('All');
  const [shortlistOnly, setShortlistOnly] = useState(false);
  const [modalKol, setModalKol] = useState<KolProfile | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(kols.map((k) => k.category))),
    [kols]
  );

  const demographics = useMemo(
    () => Array.from(new Set(kols.map((k) => k.audienceDemographic))),
    [kols]
  );

  const filteredKols = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return kols.filter((kol) => {
      if (q) {
        const matchText =
          kol.username.toLowerCase().includes(q) ||
          kol.name.toLowerCase().includes(q) ||
          kol.category.toLowerCase().includes(q);
        if (!matchText) return false;
      }
      if (platformFilter !== 'All' && kol.platform !== platformFilter) return false;
      if (categoryFilter !== 'All' && kol.category !== categoryFilter) return false;
      if (demographicFilter !== 'All' && kol.audienceDemographic !== demographicFilter) return false;
      if (kol.engagementRate < minEngagement) return false;
      if (followerFilter === 'micro' && kol.followers >= 500000) return false;
      if (followerFilter === 'macro' && (kol.followers < 500000 || kol.followers > 1000000)) return false;
      if (followerFilter === 'mega' && kol.followers <= 1000000) return false;
      if (shortlistOnly && !shortlistIds.includes(kol.id)) return false;
      return true;
    });
  }, [
    kols,
    searchQuery,
    platformFilter,
    followerFilter,
    minEngagement,
    categoryFilter,
    demographicFilter,
    shortlistOnly,
    shortlistIds,
  ]);

  const resetFilters = () => {
    setSearchQuery('');
    setPlatformFilter('All');
    setFollowerFilter('all');
    setMinEngagement(0);
    setCategoryFilter('All');
    setDemographicFilter('All');
    setShortlistOnly(false);
  };

  return (
    <div className="space-y-6">
      {/* Simulated Data Notice */}
      <div className="glass-surface-soft rounded-2xl px-4 py-3 flex items-center gap-3 text-xs sm:text-sm text-[#4D347F]">
        <Info className="w-4 h-4 text-[#7654C8] shrink-0" />
        <span>
          Seluruh profil influencer di halaman KOL Discovery merupakan <strong>data simulasi</strong> untuk demonstrasi evaluasi kampanye dan bukan pengambilan data langsung dari API Instagram/TikTok/YouTube.
        </span>
      </div>

      {/* Filter Panel */}
      <div className="glass-surface rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#85809A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari username atau nama influencer (misal: @jessica.id)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/80 border border-[#E9E1FA] text-sm text-[#241B3D] placeholder:text-[#85809A] focus:outline-none focus:ring-2 focus:ring-[#7654C8]/35"
            />
          </div>

          {/* Platform Segmented Buttons */}
          <div className="flex items-center gap-1 p-1 rounded-2xl bg-[#F4F0FF] border border-[#E9E1FA] overflow-x-auto">
            {(['All', 'Instagram', 'TikTok', 'YouTube'] as const).map((plat) => (
              <button
                key={plat}
                type="button"
                onClick={() => setPlatformFilter(plat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  platformFilter === plat
                    ? 'bg-[#7654C8] text-white shadow-xs'
                    : 'text-[#4D347F] hover:bg-white/70'
                }`}
              >
                {plat}
              </button>
            ))}
          </div>
        </div>

        {/* Secondary Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-[#85809A] mb-1">Jumlah Followers</label>
            <select
              value={followerFilter}
              onChange={(e) => setFollowerFilter(e.target.value as 'all' | 'micro' | 'macro' | 'mega')}
              className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#E9E1FA] text-xs font-medium text-[#241B3D] focus:outline-none focus:ring-2 focus:ring-[#7654C8]/35"
            >
              <option value="all">Semua Tier Followers</option>
              <option value="micro">Mid-Tier (&lt; 500K)</option>
              <option value="macro">Macro (500K – 1M)</option>
              <option value="mega">Mega (&gt; 1M)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#85809A] mb-1">Min. Engagement Rate</label>
            <select
              value={minEngagement}
              onChange={(e) => setMinEngagement(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#E9E1FA] text-xs font-medium text-[#241B3D] focus:outline-none focus:ring-2 focus:ring-[#7654C8]/35"
            >
              <option value={0}>Semua Engagement Rate</option>
              <option value={6}>Minimal 6.0%</option>
              <option value={7.5}>Minimal 7.5%</option>
              <option value={8.5}>Minimal 8.5%</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#85809A] mb-1">Kategori / Niche</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as 'All' | CategoryType)}
              className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#E9E1FA] text-xs font-medium text-[#241B3D] focus:outline-none focus:ring-2 focus:ring-[#7654C8]/35"
            >
              <option value="All">Semua Kategori</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#85809A] mb-1">Demografi Audiens</label>
            <select
              value={demographicFilter}
              onChange={(e) => setDemographicFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#E9E1FA] text-xs font-medium text-[#241B3D] focus:outline-none focus:ring-2 focus:ring-[#7654C8]/35"
            >
              <option value="All">Semua Demografi</option>
              {demographics.map((dem) => (
                <option key={dem} value={dem}>
                  {dem}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end gap-2">
            <button
              type="button"
              onClick={() => setShortlistOnly((v) => !v)}
              className={`flex-1 py-2 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                shortlistOnly
                  ? 'bg-[#7654C8] text-white border-[#7654C8]'
                  : 'bg-white/80 text-[#4D347F] border-[#E9E1FA] hover:bg-white'
              }`}
            >
              Shortlist ({shortlistIds.length})
            </button>
            <button
              type="button"
              onClick={resetFilters}
              className="p-2 rounded-xl bg-white/80 hover:bg-white border border-[#E9E1FA] text-[#85809A] hover:text-[#4D347F] cursor-pointer"
              title="Reset Filter"
              aria-label="Reset Filter"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-[#85809A]">
        <span>
          Menampilkan <strong className="text-[#241B3D] tabular-nums">{filteredKols.length}</strong> dari{' '}
          <span className="tabular-nums">{kols.length}</span> profil KOL
        </span>
      </div>

      {/* KOL Cards Grid or Empty State */}
      {filteredKols.length === 0 ? (
        <div className="glass-surface rounded-3xl p-10 text-center flex flex-col items-center">
          <KoalaPortrait variant="sleepy" className="w-28 h-28 mb-3" />
          <h3 className="font-display font-bold text-lg text-[#241B3D]">
            Tidak Ada Influencer yang Cocok
          </h3>
          <p className="text-sm text-[#85809A] max-w-md mt-1 mb-5">
            Coba longgarkan filter engagement rate, kategori, atau kata kunci pencarian Anda.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-5 py-2.5 rounded-2xl bg-[#7654C8] hover:bg-[#4D347F] text-white text-sm font-semibold cursor-pointer"
          >
            Reset Semua Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredKols.map((kol) => {
            const isShortlisted = shortlistIds.includes(kol.id);
            return (
              <div
                key={kol.id}
                className="glass-surface rounded-3xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#7654C8]/10"
              >
                <div>
                  {/* Header with Avatar & Identity */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-13 h-13 rounded-2xl text-white font-display font-bold text-base flex items-center justify-center shrink-0 shadow-sm"
                        style={{
                          background: `linear-gradient(135deg, ${kol.avatarColors[0]}, ${kol.avatarColors[1]})`,
                        }}
                      >
                        {kol.avatarInitials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-display font-bold text-base text-[#241B3D] truncate">
                            {kol.username}
                          </h3>
                          {kol.verified && <BadgeCheck className="w-4 h-4 text-[#7654C8] shrink-0" />}
                        </div>
                        <p className="text-xs text-[#85809A] truncate">
                          {kol.name} · {kol.platform}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Unboxed Metadata Line */}
                  <div className="text-xs text-[#4D347F] font-medium mb-4">
                    {kol.category} · {kol.audienceDemographic}
                  </div>

                  {/* Core Metrics Strip */}
                  <div className="grid grid-cols-3 gap-2 py-3.5 border-y border-[#E9E1FA]">
                    <div>
                      <p className="text-[11px] text-[#85809A]">Followers</p>
                      <p className="font-display font-bold text-base text-[#241B3D] tabular-nums">
                        {kol.followersLabel}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#85809A]">Engagement</p>
                      <p className="font-display font-bold text-base text-[#7654C8] tabular-nums">
                        {kol.engagementRate}%
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#85809A]">Authenticity</p>
                      <p className="font-display font-bold text-base text-emerald-600 tabular-nums">
                        {kol.authenticityScore}%
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-[#85809A] leading-relaxed mt-3.5 line-clamp-2">
                    {kol.bio}
                  </p>
                </div>

                {/* Actions */}
                <div className="mt-5 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setModalKol(kol)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl bg-[#F4F0FF] hover:bg-[#E9E1FA] text-[#4D347F] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleShortlist(kol.id)}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      isShortlisted
                        ? 'bg-[#4D347F] text-white shadow-sm'
                        : 'bg-[#7654C8] hover:bg-[#5E3FA8] text-white'
                    }`}
                  >
                    {isShortlisted ? (
                      <>
                        <BookmarkCheck className="w-3.5 h-3.5" />
                        Shortlisted
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5" />
                        Add to Shortlist
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Profile Quick-View Modal */}
      {modalKol && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241B3D]/40 backdrop-blur-sm">
          <div className="glass-surface rounded-3xl max-w-xl w-full p-6 sm:p-7 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setModalKol(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-[#F4F0FF] text-[#4D347F] hover:bg-[#E9E1FA] cursor-pointer"
              aria-label="Tutup Modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-4 mb-4">
              <div
                className="w-16 h-16 rounded-2xl text-white font-display font-bold text-xl flex items-center justify-center shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${modalKol.avatarColors[0]}, ${modalKol.avatarColors[1]})`,
                }}
              >
                {modalKol.avatarInitials}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-display font-bold text-xl text-[#241B3D]">{modalKol.username}</h3>
                  {modalKol.verified && <BadgeCheck className="w-5 h-5 text-[#7654C8]" />}
                </div>
                <p className="text-sm text-[#85809A]">
                  {modalKol.name} · {modalKol.platform} · {modalKol.location}
                </p>
                <p className="text-xs font-medium text-[#7654C8] mt-0.5">
                  {modalKol.category} · {modalKol.audienceDemographic}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#241B3D]/85 leading-relaxed mb-5">{modalKol.bio}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y border-[#E9E1FA] mb-5">
              <div>
                <p className="text-[11px] text-[#85809A]">Followers</p>
                <p className="font-display font-bold text-lg text-[#241B3D] tabular-nums">{modalKol.followersLabel}</p>
              </div>
              <div>
                <p className="text-[11px] text-[#85809A]">Engagement Rate</p>
                <p className="font-display font-bold text-lg text-[#7654C8] tabular-nums">{modalKol.engagementRate}%</p>
              </div>
              <div>
                <p className="text-[11px] text-[#85809A]">Positive Sentiment</p>
                <p className="font-display font-bold text-lg text-emerald-600 tabular-nums">{modalKol.sentiment.positivePct}%</p>
              </div>
              <div>
                <p className="text-[11px] text-[#85809A]">Authenticity Score</p>
                <p className="font-display font-bold text-lg text-[#4D347F] tabular-nums">{modalKol.authenticityScore}/100</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  onToggleShortlist(modalKol.id);
                }}
                className="px-4 py-2.5 rounded-2xl bg-[#F4F0FF] hover:bg-[#E9E1FA] text-[#4D347F] text-xs font-semibold cursor-pointer"
              >
                {shortlistIds.includes(modalKol.id) ? 'Hapus dari Shortlist' : 'Add to Shortlist'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = modalKol.id;
                  setModalKol(null);
                  onSelectKolAndNavigate(id, 'performance');
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-[#7654C8] hover:bg-[#4D347F] text-white text-xs font-semibold cursor-pointer"
              >
                Buka Performance Analytics
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
