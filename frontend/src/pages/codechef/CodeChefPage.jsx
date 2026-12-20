import { useContext } from 'react';
import Layout from '../../Components/Layout';
import PlatformEmptyState from '../../Components/PlatformEmptyState';
import { getPlatformStatus } from '../../utils/platform.js';
import RatingCard from './RatingCard';
import RatingChart from './RatingChart';
import RecentContests from './RecentContests';
import { DevContext } from '../../context/DevContext';

function getStarCount(ratingStar) {
  if (typeof ratingStar !== 'string') return 0;
  return (ratingStar.match(/★/g) || []).length;
}

export default function CodeChefPage() {
  const { codechefdata, handle, loading } = useContext(DevContext);
  const status = getPlatformStatus(handle?.codechefHandle, codechefdata);
  const isConnected = status === 'connected';

  const contestHistory =
    isConnected && Array.isArray(codechefdata?.contestHistory)
      ? codechefdata.contestHistory
      : [];
  const starCount = isConnected ? getStarCount(codechefdata?.ratingStar) : 0;

  let ratingChange = null;
  if (
    isConnected &&
    contestHistory.length >= 2 &&
    codechefdata?.rating != null &&
    contestHistory.at(-2)?.rating != null
  ) {
    const diff = codechefdata.rating - contestHistory.at(-2).rating;
    ratingChange = diff > 0 ? `+${diff}` : `${diff}`;
  }

  return (
    <Layout title="CodeChef">
      {/* Ambient glow */}
      <div
        className="fixed top-1/4 right-10 w-[40vw] h-[40vw] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(202,129,0,0.05) 0%, transparent 70%)', borderRadius: '50%', zIndex: 0 }}
      />

      <div className="relative z-10">
        {!loading && !isConnected && (
          <PlatformEmptyState
            platform="CodeChef"
            materialIcon="military_tech"
            accentColor="#ffb95f"
            error={status === 'error' ? codechefdata?.error : undefined}
            description="Add your CodeChef handle in Profile Settings to populate your rating progression, global rank, and contest history."
            className="mb-6"
          />
        )}

        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-2">
              <span className="material-symbols-outlined text-[#ffb95f] text-2xl sm:text-3xl shrink-0">military_tech</span>
              <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#dae2fd] font-['Plus_Jakarta_Sans'] leading-tight">CodeChef</h2>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[#c7c4d7]">
              <span className="text-[12px] bg-[#171f33] px-2 py-1 rounded border border-[#464554] font-['JetBrains_Mono'] break-all">
                {isConnected ? `@${codechefdata?.username}` : 'Not connected'}
              </span>
              {isConnected && (
                starCount > 0 ? (
                  <span className="text-[14px] text-[#ffb95f]">
                    {codechefdata?.ratingStar} <span className="text-[#c7c4d7] ml-1">{starCount} Star</span>
                  </span>
                ) : (
                  <span className="text-[14px] text-[#c7c4d7]">{codechefdata?.ratingStar || 'Unrated'}</span>
                )
              )}
            </div>
          </div>
          {isConnected && codechefdata?.username && (
            <a
              href={`https://www.codechef.com/users/${codechefdata.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start sm:self-auto w-full sm:w-auto justify-center bg-[#171f33] border border-[#464554] hover:border-[#ffb95f] text-[#dae2fd] text-[14px] px-4 py-2 rounded-lg transition-colors flex items-center gap-2 shrink-0"
            >
              <span className="material-symbols-outlined text-sm">open_in_new</span>
              View Profile
            </a>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 md:gap-6">
          <RatingCard
            title="Current Rating"
            value={isConnected ? (codechefdata?.rating ?? '—') : '—'}
            subtitle={isConnected ? (codechefdata?.ratingStar || 'Unrated') : 'Not connected'}
            icon="trending_up"
            badge={ratingChange}
          />
          <RatingCard
            title="Highest Rating"
            value={isConnected ? (codechefdata?.highestRating ?? '—') : '—'}
            subtitle={`Contests Attended: ${isConnected ? (codechefdata?.totalContests ?? 0) : '—'}`}
            icon="emoji_events"
          />
          <RatingCard
            title="Global Rank"
            value={isConnected && codechefdata?.globalRank != null ? codechefdata.globalRank.toLocaleString() : '—'}
            icon="public"
          />
          <RatingChart contestHistory={contestHistory} />
          <RecentContests contestHistory={contestHistory} />
        </div>
      </div>
    </Layout>
  );
}
