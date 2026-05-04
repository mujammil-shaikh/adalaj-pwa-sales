'use client';

import { BottomNavSE } from '@/components/layout/BottomNav';

export default function SELayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ paddingBottom: 'var(--bottom-nav-height)' }}>
      {children}
      <BottomNavSE />
    </div>
  );
}
