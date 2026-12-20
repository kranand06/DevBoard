// src/pages/leetcode/LeetCodePage.jsx
import React, { useContext } from 'react';
import Layout from '../../Components/Layout';
import PlatformEmptyState from '../../Components/PlatformEmptyState';
import { getPlatformStatus } from '../../utils/platform.js';
import SolvedWidget from './SolvedWidget';
import GlobalRank from './GlobalRank';
import StreakTracker from './StreakTracker';
import LanguageProficiency from './LanguageProficiency';
import TopTags from './TopTags';
import RecentActivity from './RecentActivity';
import LeetCodeHeatmap from './LeetCodeHeatmap';
import { DevContext } from '../../context/DevContext';
import ContestStats from './ContestStats';

export default function LeetCodePage() {
  const { leetcodedata, handle, loading } = useContext(DevContext);
  const status = getPlatformStatus(handle?.leetcodeHandle, leetcodedata);
  const isConnected = status === 'connected';

  return (
    <Layout title="LeetCode">
      {!loading && !isConnected && (
        <PlatformEmptyState
          platform="LeetCode"
          materialIcon="code"
          accentColor="#4edea3"
          error={status === 'error' ? leetcodedata?.error : undefined}
          description="Add your LeetCode handle in Profile Settings to populate solved problems, contest performance, streaks, and recent submissions."
          className="mb-6"
        />
      )}

      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
        <div className="min-w-0">
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#dae2fd] font-['Plus_Jakarta_Sans'] flex flex-wrap items-center gap-2 sm:gap-3 leading-tight">
            LeetCode Overview
            <span className="text-[10px] bg-[#4edea3]/15 text-[#4edea3] px-2 py-1 rounded border border-[#4edea3]/30 align-middle font-['JetBrains_Mono']">
              PRO
            </span>
          </h2>
          <p className="text-sm sm:text-[16px] text-[#c7c4d7] mt-2 break-words">
            {isConnected
              ? `Tracking progress and daily streaks for @${leetcodedata?.username}.`
              : 'Preview of LeetCode stats — connect your handle to track your progress and daily streaks.'}
          </p>
        </div>
        <a
          href="https://leetcode.com/problemset/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#4edea3] text-[#003824] text-[14px] font-semibold px-4 py-2 rounded-lg hover:bg-[#6ffbbe] transition-colors flex items-center justify-center gap-2 w-full sm:w-fit shrink-0"
        >
          <span className="material-symbols-outlined text-sm">play_arrow</span>
          Start Session
        </a>
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 md:gap-6">
        <SolvedWidget
          connected={isConnected}
          total={isConnected ? leetcodedata?.submitStats?.acSubmissionNum : []}
          allTimeStats={isConnected ? leetcodedata?.allQuestionsCount?.[0]?.count : null}
        />
        <GlobalRank rank={isConnected ? (leetcodedata?.profile?.ranking ?? null) : null} />
        <RecentActivity
          connected={isConnected}
          questions={isConnected ? (leetcodedata?.recentSolvedQuestions || []) : []}
        />
        <ContestStats
          connected={isConnected}
          contestRanking={isConnected ? leetcodedata?.contestRanking : null}
        />
        <StreakTracker
          connected={isConnected}
          userCalendar={isConnected ? leetcodedata?.userCalendar : null}
        />
        <LanguageProficiency
          connected={isConnected}
          languageProblemCount={isConnected ? (leetcodedata?.languageProblemCount || []) : []}
        />
        <TopTags
          connected={isConnected}
          tagProblemCounts={isConnected ? (leetcodedata?.tagProblemCounts || {}) : {}}
        />
        <LeetCodeHeatmap
          connected={isConnected}
          userCalendar={isConnected ? leetcodedata?.userCalendar : null}
        />
      </div>
    </Layout>
  );
}
