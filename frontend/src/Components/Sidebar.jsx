import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';

/* ─── Navigation link definitions ───────────────────────────────────────── */
const NAV_LINKS = [
  { label: 'Dashboard',      path: '/dashboard',   icon: 'dashboard' },
  { label: 'GitHub',         path: '/github',      icon: 'terminal' },
  { label: 'LeetCode',       path: '/leetcode',    icon: 'code' },
  { label: 'CodeChef',       path: '/codechef',    icon: 'military_tech' },
  { label: 'Codeforces',     path: '/codeforces',  icon: 'trending_up' },
  { label: 'Tasks',          path: '/tasks',       icon: 'checklist' },
  { label: 'Goals',          path: '/goals',       icon: 'assignment_globe' },
  { label: 'Notes',          path: '/notes',       icon: 'description' },
];

export default function Sidebar({ mobileOpen = false, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen, onClose]);

  const handleNavigate = (path) => {
    navigate(path);
    onClose?.();
  };

  const navContent = (isMobile = false) => (
    <>
      {/* ── Logo / Header ──────────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-3 px-5 py-5 md:py-6 border-b border-[#464554]">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0"
            style={{ backgroundColor: '#c0c1ff20' }}
          >
            <span
              className="material-symbols-outlined text-xl"
              style={{ color: '#c0c1ff' }}
            >
              terminal
            </span>
          </div>
          <div className="flex flex-col leading-tight min-w-0">
            <span className="text-base font-bold truncate" style={{ color: '#c0c1ff' }}>
              DevBoard
            </span>
            <span className="text-[11px]" style={{ color: '#dae2fd', opacity: 0.45 }}>
              v2.4.0
            </span>
          </div>
        </div>

        {isMobile && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex items-center justify-center w-9 h-9 rounded-lg text-[#c7c4d7] hover:bg-[#222a3d] hover:text-[#dae2fd] transition-colors shrink-0"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* ── Navigation links ───────────────────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-0.5">
        {NAV_LINKS.map(({ label, path, icon }) => {
          const active = isActive(path);
          return (
            <button
              key={path}
              onClick={() => handleNavigate(path)}
              className={[
                'w-full flex items-center gap-3 py-3 px-4 rounded-lg text-sm font-medium',
                'transition-colors duration-150 text-left',
                active
                  ? 'border-l-2 border-[#c0c1ff] bg-[#c0c1ff]/10 text-[#c0c1ff]'
                  : 'border-l-2 border-transparent text-[#c7c4d7] hover:bg-[#222a3d]',
              ].join(' ')}
              aria-current={active ? 'page' : undefined}
            >
              <span
                className="material-symbols-outlined text-[20px] leading-none flex-shrink-0"
                style={active ? { color: '#c0c1ff' } : { color: '#c7c4d7' }}
              >
                {icon}
              </span>
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* ── Footer / Support ───────────────────────────────────────────── */}
      <div className="px-2 py-4 border-t border-[#464554]">
        <button
          onClick={() => handleNavigate('/profile')}
          className={[
            'w-full flex items-center gap-3 py-3 px-4 rounded-lg text-sm transition-colors duration-150',
            isActive('/profile')
              ? 'border-l-2 border-[#c0c1ff] bg-[#c0c1ff]/10 text-[#c0c1ff]'
              : 'border-l-2 border-transparent text-[#c7c4d7] hover:bg-[#222a3d]',
          ].join(' ')}
          aria-current={isActive('/profile') ? 'page' : undefined}
        >
          <span
            className="material-symbols-outlined text-[20px] leading-none"
            style={isActive('/profile') ? { color: '#c0c1ff' } : { color: '#c7c4d7' }}
          >
            settings
          </span>
          <span>Profile Settings</span>
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside
        className="hidden md:flex flex-col w-[260px] shrink-0 h-screen sticky left-0 top-0 z-30
                   border-r border-[#464554]"
        style={{ backgroundColor: '#0b1326' }}
      >
        {navContent(false)}
      </aside>

      {/* Mobile slide-over drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-200 ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Drawer panel */}
        <aside
          className={`relative z-10 flex flex-col w-[260px] max-w-[82vw] h-full
                      border-r border-[#464554] shadow-2xl
                      transition-transform duration-200 ease-out ${
                        mobileOpen ? 'translate-x-0' : '-translate-x-full'
                      }`}
          style={{ backgroundColor: '#0b1326' }}
          aria-label="Mobile navigation"
        >
          {navContent(true)}
        </aside>
      </div>
    </>
  );
}
