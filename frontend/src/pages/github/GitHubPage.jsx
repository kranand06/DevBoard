// src/pages/github/GitHubPage.jsx
import React, { useContext } from 'react';
import Layout from '../../Components/Layout.jsx';
import BentoCard from '../../Components/BentoCard.jsx';
import PlatformEmptyState from '../../Components/PlatformEmptyState.jsx';
import { getPlatformStatus } from '../../utils/platform.js';
import GitHubProfileCard from './GitHubProfileCard';
import LanguageBreakdown from './LanguageBreakdown';
import ContributionStats from './ContributionStats';
import ActivityHeatmap from './ActivityHeatmap';
import RepoCard from './RepoCard';
import { DevContext } from '../../context/DevContext.jsx';

export default function GitHubPage() {
  const { githubdata, handle, loading } = useContext(DevContext);
  const status = getPlatformStatus(handle?.githubHandle, githubdata);
  const isConnected = status === 'connected';
  const REPOS =
    isConnected && Array.isArray(githubdata?.topRepositories)
      ? githubdata.topRepositories
      : [];

  return (
    <Layout title="GitHub Workspace">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 md:gap-6 max-w-[1600px] mx-auto">
        {!loading && !isConnected && (
          <div className="md:col-span-12">
            <PlatformEmptyState
              platform="GitHub"
              materialIcon="terminal"
              accentColor="#6ffbbe"
              error={status === 'error' ? githubdata?.error : undefined}
              description="Add your GitHub handle in Profile Settings to populate your profile, contribution heatmap, language ecosystem, and top repositories."
            />
          </div>
        )}

        {/* Row 1 */}
        <GitHubProfileCard connected={isConnected} />
        <LanguageBreakdown
          languages={isConnected ? githubdata?.languages : []}
          connected={isConnected}
        />
        <ContributionStats
          contributions={isConnected ? githubdata?.contriCalendar?.total?.lastYear : null}
          connected={isConnected}
        />

        {/* Heatmap */}
        <BentoCard className="md:col-span-12 p-4 sm:p-6 min-w-0">
          <ActivityHeatmap
            contributionCalendar={isConnected ? githubdata?.contriCalendar : null}
            connected={isConnected}
            title="Activity Heatmap"
          />
        </BentoCard>

        {/* Repos header */}
        <div className="md:col-span-12 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#dae2fd] font-['Plus_Jakarta_Sans'] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#c0c1ff]">folder_open</span>
            Top Repositories
          </h3>
          {isConnected && githubdata?.username && (
            <a
              href={`https://github.com/${githubdata.username}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] text-[#c0c1ff] hover:text-[#e1e0ff] transition-colors font-['JetBrains_Mono'] whitespace-nowrap"
            >
              View All →
            </a>
          )}
        </div>

        {/* Repo cards */}
        {REPOS.length === 0 ? (
          <BentoCard className="md:col-span-12 p-6 text-center text-sm text-[#c7c4d7]">
            {isConnected
              ? 'No public repositories available.'
              : 'Connect your GitHub handle to view your top repositories here.'}
          </BentoCard>
        ) : (
          REPOS.map((repo) => <RepoCard key={repo.name} repo={repo} />)
        )}
      </div>
    </Layout>
  );
}
