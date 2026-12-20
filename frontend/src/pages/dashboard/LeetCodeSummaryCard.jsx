// src/pages/dashboard/LeetCodeSummaryCard.jsx
import { useContext } from 'react';
import BentoCard from '../../Components/BentoCard';
import PlatformEmptyState from '../../Components/PlatformEmptyState';
import { getPlatformStatus } from '../../utils/platform.js';
import { DevContext } from '../../context/DevContext';

export default function LeetCodeSummaryCard() {
  const { leetcodedata, handle, loading } = useContext(DevContext);
  const status = getPlatformStatus(handle?.leetcodeHandle, leetcodedata);
  const isConnected = status === 'connected';

  const submission =
    isConnected && Array.isArray(leetcodedata?.submitStats?.acSubmissionNum)
      ? leetcodedata.submitStats.acSubmissionNum
      : [];
  const totalSolved = isConnected ? (submission[0]?.count ?? 0) : null;
  const topLanguages =
    isConnected && Array.isArray(leetcodedata?.languageProblemCount)
      ? leetcodedata.languageProblemCount.slice(0, 2)
      : [];
  const ranking = isConnected ? leetcodedata?.profile?.ranking : null;
  const streak = isConnected ? leetcodedata?.userCalendar?.streak : null;

  const bars = [
    {
      label: 'Easy',
      count: isConnected ? (submission[1]?.count ?? 0) : '—',
      pct: isConnected && totalSolved ? ((submission[1]?.count ?? 0) / totalSolved) * 100 : 0,
      color: '#4edea3',
    },
    {
      label: 'Medium',
      count: isConnected ? (submission[2]?.count ?? 0) : '—',
      pct: isConnected && totalSolved ? ((submission[2]?.count ?? 0) / totalSolved) * 100 : 0,
      color: '#ffb95f',
    },
    {
      label: 'Hard',
      count: isConnected ? (submission[3]?.count ?? 0) : '—',
      pct: isConnected && totalSolved ? ((submission[3]?.count ?? 0) / totalSolved) * 100 : 0,
      color: '#ffb4ab',
    },
  ];

  return (
    <BentoCard className="md:col-span-12 lg:col-span-4 p-5 sm:p-6 md:p-8 flex flex-col min-h-[280px] sm:min-h-[360px]">
      {!loading && !isConnected && (
        <PlatformEmptyState
          compact
          platform="LeetCode"
          materialIcon="code"
          accentColor="#4edea3"
          error={status === 'error' ? leetcodedata?.error : undefined}
          description="Connect LeetCode to load stats"
          className="mb-5"
        />
      )}

      {/* Header */}
      <div className="flex flex-wrap justify-between items-start gap-3 mb-6">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-[#222a3d] flex items-center justify-center border border-[#464554] shrink-0">
            <span className="material-symbols-outlined text-[20px] text-[#dae2fd]">code</span>
          </div>
          <div className="min-w-0">
            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#dae2fd] font-['Plus_Jakarta_Sans']">LeetCode</h3>
            <p className={`text-[13px] sm:text-[14px] truncate ${isConnected ? 'text-[#c7c4d7]' : 'text-[#908fa0]'}`}>
              {isConnected ? `@${leetcodedata?.username}` : 'Not connected'}
            </p>
          </div>
        </div>
        <div className="text-right shrink-0">
          <span className="text-[10px] text-[#c7c4d7] uppercase tracking-wider block mb-1">Rank</span>
          <span className="text-xl sm:text-[24px] font-bold text-[#dae2fd] font-['Plus_Jakarta_Sans']">
            {ranking ? ranking.toLocaleString() : '—'}
          </span>
        </div>
      </div>

      {/* Badges & Streak */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <div className="flex flex-wrap gap-2">
          {topLanguages.length > 0 ? (
            topLanguages.map((lang) => (
              <span
                key={lang.languageName}
                className="px-2.5 py-1 rounded text-xs font-medium bg-[#222a3d] text-[#dae2fd] border border-[#464554]"
              >
                {`${lang.languageName} (${lang.problemsSolved ?? 0})`}
              </span>
            ))
          ) : (
            <span className="px-2.5 py-1 rounded text-xs font-medium bg-[#222a3d] text-[#908fa0] border border-dashed border-[#464554]">
              {isConnected ? 'No languages' : 'Languages'}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 text-[#ffb95f] shrink-0">
          <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
          <span className="text-[10px] font-bold font-['JetBrains_Mono']">
            {streak != null ? `${streak} Days` : '—'}
          </span>
        </div>
      </div>

      {/* Total */}
      <div className="text-center mb-6">
        <span className="block text-4xl sm:text-[48px] font-bold text-[#c0c1ff] font-['Plus_Jakarta_Sans'] leading-tight">
          {totalSolved != null ? totalSolved : '—'}
        </span>
        <span className="text-[10px] text-[#c7c4d7] uppercase tracking-wider">Total Solved</span>
      </div>

      {/* Difficulty bars */}
      <div className="flex-1 flex flex-col justify-end space-y-4">
        {bars.map((b) => (
          <div key={b.label}>
            <div className="flex justify-between mb-1.5">
              <span className="text-[12px] font-['JetBrains_Mono']" style={{ color: b.color }}>{b.label}</span>
              <span className="text-[12px] font-['JetBrains_Mono'] text-[#dae2fd] font-medium">{b.count}</span>
            </div>
            <div className="h-1.5 w-full bg-[#222a3d] rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${b.pct}%`, backgroundColor: b.color }} />
            </div>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
