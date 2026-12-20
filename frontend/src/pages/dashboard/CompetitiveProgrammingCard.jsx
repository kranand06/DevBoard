// src/pages/dashboard/CompetitiveProgrammingCard.jsx
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import BentoCard from '../../Components/BentoCard';
import { getPlatformStatus } from '../../utils/platform.js';
import { DevContext } from '../../context/DevContext';

function getStarCount(ratingStar) {
  if (typeof ratingStar !== 'string') return 0;
  return (ratingStar.match(/★/g) || []).length;
}

export default function CompetitiveProgrammingCard() {
  const { codechefdata, codeforcesdata, handle, loading } = useContext(DevContext);

  const codechefStatus = getPlatformStatus(handle?.codechefHandle, codechefdata);
  const codeforcesStatus = getPlatformStatus(handle?.codeforcesHandle, codeforcesdata);
  const isCodeChefConnected = codechefStatus === 'connected';
  const isCodeforcesConnected = codeforcesStatus === 'connected';

  const codechefStars = isCodeChefConnected ? getStarCount(codechefdata?.ratingStar) : 0;

  return (
    <BentoCard className="md:col-span-12 p-5 sm:p-6 md:p-8 min-h-[180px] sm:min-h-[220px]">
      <div className="flex items-center gap-3 mb-5 sm:mb-6">
        <span className="material-symbols-outlined text-[#ffb95f]" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
        <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#dae2fd] font-['Plus_Jakarta_Sans']">Competitive Programming</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* CodeChef */}
        <div className="bg-[#131b2e] rounded-xl p-4 sm:p-6 border border-[#464554] flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
              <span className="text-[17px] sm:text-[18px] font-semibold text-[#dae2fd] font-['Plus_Jakarta_Sans']">CodeChef</span>
              {codechefStars > 0 && (
                <div className="flex items-center">
                  {Array.from({ length: codechefStars }).map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[18px] sm:text-[22px] text-[#ffb95f]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
              )}
              {!loading && !isCodeChefConnected && (
                <Link
                  to="/profile"
                  className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border border-[#ffb95f]/40 bg-[#ffb95f]/10 text-[#ffb95f] hover:bg-[#ffb95f]/20 transition-colors"
                >
                  {codechefStatus === 'error' ? 'Update Handle' : 'Connect'}
                </Link>
              )}
            </div>
            <span className={`text-[10px] uppercase tracking-wider block ${codechefStatus === 'error' ? 'text-[#ffb4ab]' : 'text-[#c7c4d7]'}`}>
              {codechefStatus === 'error'
                ? codechefdata?.error
                : `Global Rank: ${isCodeChefConnected && codechefdata?.globalRank != null ? codechefdata.globalRank.toLocaleString() : '—'}`}
            </span>
          </div>
          <div className="sm:text-right shrink-0">
            <span className="text-3xl sm:text-[42px] lg:text-[48px] font-bold text-[#dae2fd] font-['Plus_Jakarta_Sans'] leading-tight">
              {isCodeChefConnected ? (codechefdata?.rating ?? '—') : '—'}
            </span>
            <span className="block text-[10px] text-[#c7c4d7] uppercase tracking-wider">Rating</span>
          </div>
        </div>

        {/* Codeforces */}
        <div className="relative bg-[#131b2e] rounded-xl p-4 sm:p-6 border border-[#464554] flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-[#ffb4ab]/5 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
              <span className="text-[17px] sm:text-[18px] font-semibold text-[#ffb4ab] font-['Plus_Jakarta_Sans']">Codeforces</span>
              {!loading && !isCodeforcesConnected && (
                <Link
                  to="/profile"
                  className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border border-[#ffb4ab]/40 bg-[#ffb4ab]/10 text-[#ffb4ab] hover:bg-[#ffb4ab]/20 transition-colors"
                >
                  {codeforcesStatus === 'error' ? 'Update Handle' : 'Connect'}
                </Link>
              )}
            </div>
            <span className={`text-[10px] uppercase tracking-wider block break-words ${codeforcesStatus === 'error' ? 'text-[#ffb4ab]' : 'text-[#c7c4d7]'}`}>
              {codeforcesStatus === 'error'
                ? codeforcesdata?.error
                : isCodeforcesConnected
                  ? `@${codeforcesdata?.handle}${codeforcesdata?.rank ? ` • ${codeforcesdata.rank}` : ''}`
                  : 'Not connected'}
            </span>
          </div>
          <div className="sm:text-right relative z-10 shrink-0">
            <span className="text-3xl sm:text-[42px] lg:text-[48px] font-bold text-[#ffb4ab] font-['Plus_Jakarta_Sans'] leading-tight">
              {isCodeforcesConnected ? (codeforcesdata?.rating ?? '—') : '—'}
            </span>
            <span className="block text-[10px] text-[#c7c4d7] uppercase tracking-wider">Rating</span>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
