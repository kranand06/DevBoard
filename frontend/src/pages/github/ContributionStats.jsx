// src/pages/github/ContributionStats.jsx
import React from 'react';
import BentoCard from '../../Components/BentoCard';

export default function ContributionStats({ contributions, connected = true }) {
  return (
    <BentoCard className="md:col-span-12 lg:col-span-4 p-5 sm:p-6 flex flex-col items-center justify-center text-center min-h-[220px] sm:min-h-[300px]">
      <span
        className="material-symbols-outlined text-[64px] sm:text-[84px] lg:text-[96px] text-[#4edea3] mb-3 sm:mb-4 opacity-80"
        style={{ fontVariationSettings: "'FILL' 1" }}
      >
        local_fire_department
      </span>
      <div className="text-4xl sm:text-[48px] font-bold text-[#dae2fd] font-['Plus_Jakarta_Sans'] leading-tight mb-1">
        {connected && contributions != null ? contributions : '—'}
      </div>
      <div className="text-[17px] sm:text-[18px] font-semibold text-[#4edea3] font-['Plus_Jakarta_Sans'] mb-3">Contributions</div>
      <div className="text-[12px] text-[#c7c4d7] bg-[#222a3d] px-3 py-1 rounded-full border border-[#464554] font-['JetBrains_Mono']">
        Last 12 Months
      </div>
    </BentoCard>
  );
}
