import React, { useContext } from 'react';
import { ExternalLink } from 'lucide-react';
import BentoCard from '../../Components/BentoCard.jsx';
import PlatformEmptyState from '../../Components/PlatformEmptyState.jsx';
import { getPlatformStatus } from '../../utils/platform.js';
import { DevContext } from '../../context/DevContext';

const GitHubIcon = ({ className = 'w-5 h-5 sm:w-6 sm:h-6 fill-[#dae2fd]' }) => (
  <svg className={className} viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

export default function GitHubSummaryCard() {
  const { githubdata, handle, loading } = useContext(DevContext);
  const status = getPlatformStatus(handle?.githubHandle, githubdata);
  const isConnected = status === 'connected';

  const topRepos =
    isConnected && Array.isArray(githubdata?.topRepositories)
      ? githubdata.topRepositories.slice(0, 4)
      : [];
  const lastYearContributions = isConnected
    ? githubdata?.contriCalendar?.total?.lastYear
    : null;

  return (
    <BentoCard className="md:col-span-12 lg:col-span-8 p-5 sm:p-6 md:p-8 flex flex-col min-h-[280px] sm:min-h-[360px]">
      {!loading && !isConnected && (
        <PlatformEmptyState
          compact
          platform="GitHub"
          accentColor="#6ffbbe"
          icon={<GitHubIcon className="w-3.5 h-3.5 fill-[#6ffbbe] shrink-0" />}
          error={status === 'error' ? githubdata?.error : undefined}
          description="Connect GitHub to populate your contributions and repositories"
          className="mb-5"
        />
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6 sm:mb-8">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#222a3d] flex items-center justify-center border border-[#464554] shrink-0">
            <GitHubIcon />
          </div>
          <div className="min-w-0">
            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#dae2fd] font-['Plus_Jakarta_Sans'] truncate">
              {isConnected ? githubdata?.name || githubdata?.username : 'GitHub'}
            </h3>
            <p className={`text-[13px] sm:text-[14px] truncate ${isConnected ? 'text-[#c7c4d7]' : 'text-[#908fa0]'}`}>
              {isConnected ? `@${githubdata?.username}` : 'Not connected'}
            </p>
          </div>
        </div>
        <div className="sm:text-right shrink-0">
          <span className="text-[10px] text-[#c7c4d7] uppercase tracking-wider block mb-1">
            Contributions (Last Year)
          </span>
          <span className="text-3xl sm:text-[42px] md:text-[48px] font-bold text-[#6ffbbe] font-['Plus_Jakarta_Sans'] leading-tight">
            {lastYearContributions != null ? lastYearContributions : '—'}
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap gap-5 sm:gap-6 mb-6 sm:mb-8">
        <div className="flex flex-col">
          <span className="text-xl sm:text-[24px] font-bold text-[#dae2fd] font-['Plus_Jakarta_Sans']">
            {isConnected ? (githubdata?.totalRepos ?? 0) : '—'}
          </span>
          <span className="text-[10px] text-[#c7c4d7] uppercase tracking-wider mt-1">Repos</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xl sm:text-[24px] font-bold text-[#dae2fd] font-['Plus_Jakarta_Sans']">
            {isConnected ? (githubdata?.followers ?? 0) : '—'}
          </span>
          <span className="text-[10px] text-[#c7c4d7] uppercase tracking-wider mt-1">Followers</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xl sm:text-[24px] font-bold text-[#dae2fd] font-['Plus_Jakarta_Sans']">
            {isConnected ? (githubdata?.following ?? 0) : '—'}
          </span>
          <span className="text-[10px] text-[#c7c4d7] uppercase tracking-wider mt-1">Following</span>
        </div>
      </div>

      {/* Repos */}
      <h4 className="text-[10px] text-[#c7c4d7] uppercase tracking-wider mb-3 sm:mb-4 mt-auto">
        Top Repositories
      </h4>
      {topRepos.length === 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[0, 1].map((idx) => (
            <div
              key={idx}
              className="min-w-0 p-4 rounded-xl bg-[#131b2e] border border-dashed border-[#464554] text-[#908fa0]"
            >
              <div className="flex justify-between items-center gap-2 mb-2">
                <span className="text-[13px] font-medium">
                  {isConnected ? 'No repository' : 'Repository preview'}
                </span>
                <ExternalLink size={14} className="shrink-0 text-[#464554]" />
              </div>
              <p className="text-[12px] text-[#908fa0]/80 line-clamp-1">
                {isConnected
                  ? 'No public repositories found.'
                  : 'Connect GitHub to display your top repos.'}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {topRepos.map((r) => (
            <a
              href={r.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              key={r.name}
              className="group min-w-0 p-4 rounded-xl bg-[#131b2e] border border-[#464554] hover:border-[#c0c1ff]/50 transition-all cursor-pointer"
            >
              <div className="flex justify-between items-center gap-2 mb-2 min-w-0">
                <span className="text-[14px] font-semibold text-[#dae2fd] group-hover:text-[#c0c1ff] transition-colors truncate">
                  {r.name}
                </span>
                <ExternalLink size={14} className="shrink-0 text-[#464554] group-hover:text-[#c0c1ff]" />
              </div>
              <p className="text-[12px] text-[#c7c4d7] line-clamp-1">
                {r.description || r.language || 'No description provided'}
              </p>
            </a>
          ))}
        </div>
      )}
    </BentoCard>
  );
}
