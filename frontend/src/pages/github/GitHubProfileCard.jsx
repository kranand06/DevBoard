import { Users, BookMarked } from 'lucide-react';
import { useContext } from 'react';
import { DevContext } from '../../context/DevContext';


export default function GitHubProfileCard({ connected = false }) {
  const { githubdata } = useContext(DevContext);
  const { name, username, bio, avatarUrl, totalRepos, followers } =
    (connected && githubdata) || {};
  const displayName = connected ? name || username || 'GitHub User' : 'GitHub Profile';
  const initials = connected ? displayName.slice(0, 2).toUpperCase() : 'GH';

  return (
    <div className="bg-[#0b1326] border border-[#464554] rounded-xl hover:border-[#c0c1ff] transition-colors p-5 sm:p-6 md:col-span-6 lg:col-span-4 min-w-0 flex flex-col items-center justify-center gap-4">
      {/* ── Avatar ─────────────────────────────────────────────────────── */}
      <div className="relative">
        {connected && avatarUrl ? (
          <img
            src={avatarUrl}
            alt={`${displayName}'s avatar`}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover"
            style={{ border: '2px solid #c0c1ff' }}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        ) : (
          <div
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center text-2xl font-bold bg-[#222a3d]"
            style={{ border: '2px solid #464554', color: '#908fa0' }}
          >
            {initials}
          </div>
        )}
      </div>

      {/* ── Identity ───────────────────────────────────────────────────── */}
      <div className="text-center w-full min-w-0">
        <p className="text-base font-bold break-words" style={{ color: '#dae2fd' }}>{displayName}</p>
        <p
          className="text-sm mt-0.5 break-all"
          style={{ color: connected ? '#c0c1ff' : '#908fa0' }}
        >
          {connected && username ? `@${username}` : 'Not connected'}
        </p>
        {connected && bio && (
          <p className="text-sm mt-1 break-words" style={{ color: '#c0c1ff' }}>{bio}</p>
        )}
      </div>

      {/* ── Stats Row ──────────────────────────────────────────────────── */}
      <div
        className="flex items-center w-full border-t pt-4 mt-1 gap-4"
        style={{ borderColor: '#464554' }}
      >
        {/* Repos */}
        <div className="flex-1 flex flex-col items-center gap-1">
          <div className="flex items-center gap-1.5">
            <BookMarked size={14} style={{ color: '#c0c1ff' }} />
            <span className="text-lg font-bold" style={{ color: '#dae2fd' }}>
              {connected ? (totalRepos ?? 0) : '—'}
            </span>
          </div>
          <span className="text-xs" style={{ color: '#dae2fd', opacity: 0.5 }}>Repos</span>
        </div>

        {/* Vertical divider */}
        <div className="w-px h-8" style={{ backgroundColor: '#464554' }} />

        {/* Followers */}
        <div className="flex-1 flex flex-col items-center gap-1">
          <div className="flex items-center gap-1.5">
            <Users size={14} style={{ color: '#4edea3' }} />
            <span className="text-lg font-bold" style={{ color: '#dae2fd' }}>
              {connected ? (followers ?? 0) : '—'}
            </span>
          </div>
          <span className="text-xs" style={{ color: '#dae2fd', opacity: 0.5 }}>Followers</span>
        </div>
      </div>
    </div>
  );
}
