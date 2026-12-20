import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RefreshCw, Menu } from 'lucide-react';
import { UserContext } from '../context/UserContext';
import { DevContext } from '../context/DevContext';

function getInitials(name = '') {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export default function Header({ title, subtitle, onMenuClick }) {

  const { user } = useContext(UserContext);
  const { refreshData } = useContext(DevContext);
  const navigate = useNavigate();
  const [syncing, setSyncing] = useState(false);

  const displayName = user?.name || user?.login || 'Developer';
  const initials = getInitials(displayName);
  const resolvedSubtitle = subtitle || 'Overview of your workspace';

  /** Simulate a sync action with a brief spinner state */
  const handleSync = async () => {
    setSyncing(true);
    await refreshData();
    setSyncing(false)
  };

  return (
    <header
      className="sticky top-0 z-40 flex items-center justify-between px-4 md:px-6 py-3
                 border-b border-[#464554] backdrop-blur-md"
      style={{ backgroundColor: 'rgba(11,19,38,0.80)' }}
    >
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={onMenuClick}
          className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg
                     text-[#dae2fd] hover:bg-[#222a3d] transition-colors flex-shrink-0"
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <div className="min-w-0">
          <h1
            className="text-base md:text-lg font-semibold truncate leading-tight"
            style={{ color: '#dae2fd' }}
          >
            {title}
          </h1>
          {resolvedSubtitle && (
            <p
              className="text-xs truncate leading-tight"
              style={{ color: '#dae2fd', opacity: 0.5 }}
            >
              {resolvedSubtitle}
            </p>
          )}
        </div>
      </div>

      {/* ── Right: actions + user identity ────────────────────────────── */}
      <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 flex-shrink-0 ml-2 sm:ml-4">
        {/* Sync button */}
        <button
          onClick={handleSync}
          className="flex items-center justify-center w-9 h-9 rounded-lg
                     text-[#dae2fd] hover:bg-[#222a3d] transition-colors"
          aria-label="Sync data"
          title="Sync all platforms"
        >
          <RefreshCw
            size={17}
            className={syncing ? 'animate-spin' : ''}
            style={{ color: '#4edea3' }}
          />
        </button>

        {/* Vertical divider */}
        <div
          className="hidden md:block w-px h-6 mx-1 flex-shrink-0"
          style={{ backgroundColor: '#464554' }}
        />

        {/* Avatar + username */}
        <button
          type="button"
          onClick={() => navigate('/profile')}
          className="flex items-center gap-2.5 rounded-lg p-0.5 md:px-1.5 md:py-1 hover:bg-[#222a3d] transition-colors"
          aria-label="Open profile settings"
        >
          {/* Avatar circle with initials */}
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center
                       text-xs font-bold flex-shrink-0 select-none"
            style={{ backgroundColor: '#c0c1ff20', color: '#c0c1ff' }}
          >
            {initials}
          </div>
          <span
            className="hidden md:inline text-sm font-medium truncate max-w-[120px]"
            style={{ color: '#dae2fd' }}
          >
            {displayName}
          </span>
        </button>
      </div>
    </header>
  );
}


// export default function Header({
//   title = 'Dashboard',
//   subtitle = '',
//   userName = 'Developer',
// }) {
//   return (
//     <header
//       className="flex items-center justify-between border-b border-[#464554] px-6 py-4"
//       style={{ backgroundColor: '#0b1326' }}
//     >
//       <div>
//         <h1 className="text-xl font-semibold text-[#dae2fd]">
//           {title}
//         </h1>

//         {subtitle && (
//           <p className="mt-1 text-sm text-[#c7c4d7]">
//             {subtitle}
//           </p>
//         )}
//       </div>

//       <div className="flex items-center gap-3">
//         <div
//           className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold"
//           style={{ backgroundColor: '#c0c1ff20', color: '#c0c1ff' }}
//         >
//           {userName.charAt(0).toUpperCase()}
//         </div>

//         <span className="text-sm font-medium text-[#dae2fd]">
//           {userName}
//         </span>
//       </div>
//     </header>
//   );
// }