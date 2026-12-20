import { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout({ title, subtitle, children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div
      className="flex min-h-screen w-full overflow-x-clip"
      style={{ backgroundColor: '#0b1326' }}
    >
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title={title}
          subtitle={subtitle}
          onMenuClick={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 min-w-0 p-4 sm:p-5 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}