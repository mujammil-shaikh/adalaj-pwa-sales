'use client';

import { useAuthStore } from '@/lib/stores/auth';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export default function SEProfilePage() {
  const { user, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    logout();
    router.push('/login');
  };

  const menuItems = [
    { label: 'My Targets', href: '/se/targets', icon: '🎯' },
    { label: 'Expenses', href: '/se/expenses', icon: '💰' },
    { label: 'Report History', href: '/se/report/history', icon: '📊' },
    { label: 'Price Catalog', href: '/se/catalog', icon: '📦' },
    { label: 'Notifications', href: '/se/notifications', icon: '🔔' },
  ];

  return (
    <div style={{ padding: '16px', maxWidth: '500px', margin: '0 auto' }}>
      {/* Profile Header */}
      <div className="card" style={{ textAlign: 'center', padding: '24px', marginBottom: '16px' }}>
        <div style={{
          width: '72px', height: '72px', borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--brand-primary), var(--brand-primary-dark))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 12px', fontSize: '28px', color: '#fff', fontWeight: 700,
        }}>
          {user?.full_name?.charAt(0) || 'U'}
        </div>
        <h2 style={{ fontSize: '18px', fontWeight: 600 }}>{user?.full_name || 'User'}</h2>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{user?.role} • {user?.base_city}</p>
        <p style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '4px' }}>📱 {user?.phone}</p>
      </div>

      {/* Menu Items */}
      <div className="card" style={{ padding: '0', overflow: 'hidden', marginBottom: '16px' }}>
        {menuItems.map((item, i) => (
          <a key={item.label} href={item.href} style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            padding: '14px 16px', textDecoration: 'none', color: 'var(--text-primary)',
            borderBottom: i < menuItems.length - 1 ? '1px solid var(--border-default)' : 'none',
          }}>
            <span style={{ fontSize: '18px' }}>{item.icon}</span>
            <span style={{ flex: 1, fontSize: '14px', fontWeight: 500 }}>{item.label}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-tertiary)" strokeWidth="2">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </a>
        ))}
      </div>

      {/* Logout */}
      <button onClick={handleLogout} className="btn btn-outline" style={{
        width: '100%', color: 'var(--danger)', borderColor: 'var(--danger)',
      }}>
        Sign Out
      </button>

      <p style={{ textAlign: 'center', fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '16px' }}>
        v1.0.0 • Adalaj Foods Sales
      </p>
    </div>
  );
}
