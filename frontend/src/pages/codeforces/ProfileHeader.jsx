// src/pages/codeforces/ProfileHeader.jsx
import React from 'react';
import BentoCard from '../../Components/BentoCard';

export default function ProfileHeader({ codeforcesdata, connected = true }) {
  function formatUnixTimestamp(timestamp) {
    if (!timestamp) return null;
    const date = new Date(Number(timestamp) * 1000);
    if (Number.isNaN(date.getTime())) return null;
    return date.toLocaleString('en-IN', {
      dateStyle: 'medium',
    });
  }

  const registeredDate = connected
    ? formatUnixTimestamp(codeforcesdata?.registrationTimeSeconds)
    : null;

  return (
    <BentoCard className="glass-panel rounded-xl p-5 sm:p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start gap-5 sm:gap-6 relative overflow-hidden mb-4 sm:mb-6">
      {/* Bg glow */}
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#8083ff] rounded-full mix-blend-screen filter blur-[80px] opacity-10 pointer-events-none" />

      {/* Info */}
      <div className="flex-1 w-full min-w-0 text-center md:text-left relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#222a3d] border border-[#464554] mb-3">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: connected ? '#6ffbbe' : '#908fa0' }}
          />
          <span className="text-[10px] text-[#dae2fd] uppercase tracking-wider font-['JetBrains_Mono']">
            {connected ? (codeforcesdata?.rank || 'Unrated') : 'Not connected'}
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#dae2fd] font-['Plus_Jakarta_Sans'] leading-tight break-all sm:break-normal">
          {connected && codeforcesdata?.handle ? `@${codeforcesdata.handle}` : 'Codeforces'}
        </h2>
        <p className="text-sm sm:text-[16px] text-[#c7c4d7] mt-2">
          {connected
            ? `Competitive Programmer${registeredDate ? ` | Registered on ${registeredDate}` : ''}`
            : 'Connect your Codeforces handle to track your rating and contest history.'}
        </p>

        <div className="flex flex-wrap justify-center md:justify-start gap-5 sm:gap-6 mt-5 sm:mt-6">
          {[
            { label: 'Rating', value: connected ? (codeforcesdata?.rating ?? '—') : '—', color: '#6ffbbe' },
            { label: 'Max Rating', value: connected ? (codeforcesdata?.maxRating ?? '—') : '—', color: '#c0c1ff' },
            { label: 'Contribution', value: connected ? (codeforcesdata?.contribution ?? '—') : '—', color: '#dae2fd' },
          ].map((s, idx, arr) => (
            <React.Fragment key={s.label}>
              <div className="flex flex-col">
                <span className="text-[10px] text-[#908fa0] uppercase font-['JetBrains_Mono'] tracking-wider">{s.label}</span>
                <span className="text-xl sm:text-[24px] font-bold font-['Plus_Jakarta_Sans']" style={{ color: s.color }}>{s.value}</span>
              </div>
              {idx < arr.length - 1 && <div className="w-px h-10 bg-[#464554] hidden md:block" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </BentoCard>
  );
}
