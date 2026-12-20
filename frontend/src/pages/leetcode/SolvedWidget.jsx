// src/pages/leetcode/SolvedWidget.jsx
import React from 'react';
import BentoCard from '../../Components/BentoCard.jsx';



export default function SolvedWidget({ total, allTimeStats, connected = true }) {
  const totalSolved = connected ? (total?.[0]?.count ?? 0) : null;

  const difficulties = [
    {
      label: 'Easy',
      count: connected ? (total?.[1]?.count ?? 0) : '—',
      pct: connected && totalSolved && total?.[1] ? ((total[1].count / totalSolved) * 100).toFixed(1) : 0,
      pctLabel: connected && totalSolved && total?.[1] ? ((total[1].count / totalSolved) * 100).toFixed(1) : '—',
      color: '#4edea3',
    },
    {
      label: 'Medium',
      count: connected ? (total?.[2]?.count ?? 0) : '—',
      pct: connected && totalSolved && total?.[2] ? ((total[2].count / totalSolved) * 100).toFixed(1) : 0,
      pctLabel: connected && totalSolved && total?.[2] ? ((total[2].count / totalSolved) * 100).toFixed(1) : '—',
      color: '#ffb95f',
    },
    {
      label: 'Hard',
      count: connected ? (total?.[3]?.count ?? 0) : '—',
      pct: connected && totalSolved && total?.[3] ? ((total[3].count / totalSolved) * 100).toFixed(1) : 0,
      pctLabel: connected && totalSolved && total?.[3] ? ((total[3].count / totalSolved) * 100).toFixed(1) : '—',
      color: '#ffb4ab',
    },
  ];


  return (
    <BentoCard className="md:col-span-12 lg:col-span-8 p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden group min-h-[200px]">
      {/* Faint bg icon */}
      <div className="absolute top-0 right-0 p-3 sm:p-4 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
        <span className="material-symbols-outlined text-[72px] sm:text-[100px] lg:text-[120px] text-[#4edea3]">emoji_events</span>
      </div>

      <div className="relative z-10">
        <h3 className="text-[16px] sm:text-[18px] text-[#c7c4d7] font-['Plus_Jakarta_Sans'] mb-1">Total Problems Solved</h3>
        <div className="flex items-baseline flex-wrap gap-2 sm:gap-3 mt-2">
          <span className="text-4xl sm:text-[48px] font-bold text-[#4edea3] font-['Plus_Jakarta_Sans'] leading-tight"
            style={{ textShadow: '0 0 10px rgba(78,222,163,0.3)' }}>
            {totalSolved != null ? totalSolved : '—'}
          </span>
          {allTimeStats != null && (
            <span className="text-sm sm:text-[16px] text-[#c7c4d7]">/ {allTimeStats}</span>
          )}
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-5 sm:pt-6 border-t border-[#464554]/50">
        {difficulties.map((d) => (
          <div key={d.label} className="min-w-0">
            <div className="flex flex-wrap justify-between items-center gap-1 mb-1.5">
              <span className="text-[12px] font-['JetBrains_Mono']" style={{ color: d.color }}>
                {d.label} {d.count}
              </span>
              <span className="text-[12px] font-['JetBrains_Mono'] text-[#c7c4d7]">({d.pctLabel}%)</span>
            </div>
            <div className="h-1.5 w-full bg-[#2d3449] rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${d.pct}%`, backgroundColor: d.color }} />
            </div>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
