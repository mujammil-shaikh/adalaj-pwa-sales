'use client';

import { useAuthStore } from '@/lib/stores/auth';
import Link from 'next/link';

export default function SEHomePage() {
  const { user } = useAuthStore();
  const firstName = user?.full_name?.split(' ')[0] || 'there';

  // Demo KPI data
  const kpis = [
    { label: 'Total Calls', value: '0', target: '20', color: 'var(--brand-primary)' },
    { label: 'Productive', value: '0', target: '12', color: 'var(--success)' },
    { label: 'Revenue', value: '₹0', target: '₹25K', color: 'var(--info)' },
    { label: 'Strike Rate', value: '0%', target: '60%', color: 'var(--warning)' },
  ];

  const quickActions = [
    { label: 'New Visit', href: '/se/visit/new', icon: '📋', color: '#E65A1E' },
    { label: 'My Stores', href: '/se/stores', icon: '🏪', color: '#2563EB' },
    { label: 'Beat Plan', href: '/se/pjp', icon: '🗺️', color: '#16A34A' },
    { label: 'Catalog', href: '/se/catalog', icon: '📦', color: '#D97706' },
    { label: 'Expenses', href: '/se/expenses', icon: '💰', color: '#7C3AED' },
    { label: 'Report', href: '/se/report/daily', icon: '📊', color: '#EC4899' },
  ];

  return (
    <div style={{ padding: '16px', maxWidth: '500px', margin: '0 auto' }}>
      {/* Header */}
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        paddingTop: '8px',
      }}>
        <div>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'} 👋
          </p>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)' }}>
            {firstName}
          </h1>
        </div>
        <Link href="/se/notifications" style={{
          width: '40px', height: '40px', borderRadius: '50%',
          background: 'var(--bg-surface)', border: '1px solid var(--border-default)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          textDecoration: 'none',
        }}>
          🔔
        </Link>
      </header>

      {/* Morning Declaration Banner */}
      <div className="card animate-fade-in" style={{
        background: 'linear-gradient(135deg, var(--brand-primary), var(--brand-primary-dark))',
        color: '#fff',
        border: 'none',
        marginBottom: '16px',
        cursor: 'pointer',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '44px', height: '44px', borderRadius: '12px',
            background: 'rgba(255,255,255,0.2)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', fontSize: '20px',
          }}>
            ☀️
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 600, fontSize: '15px' }}>Morning Declaration</p>
            <p style={{ fontSize: '12px', opacity: 0.85 }}>Tap to start your day</p>
          </div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '10px',
        marginBottom: '20px',
      }}>
        {kpis.map((kpi) => (
          <div key={kpi.label} className="card animate-fade-in" style={{ padding: '14px' }}>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>{kpi.label}</p>
            <p style={{ fontSize: '24px', fontWeight: 700, color: kpi.color }}>{kpi.value}</p>
            <div style={{
              marginTop: '8px', height: '4px', borderRadius: '2px',
              background: 'var(--bg-primary)',
            }}>
              <div style={{
                height: '100%', width: '0%', borderRadius: '2px',
                background: kpi.color, transition: 'width 0.5s ease',
              }} />
            </div>
            <p style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '4px' }}>
              Target: {kpi.target}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Actions Grid */}
      <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '12px', color: 'var(--text-primary)' }}>
        Quick Actions
      </h3>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '10px',
        marginBottom: '20px',
      }}>
        {quickActions.map((action) => (
          <Link key={action.label} href={action.href} className="card animate-fade-in" style={{
            padding: '14px 8px',
            textAlign: 'center',
            textDecoration: 'none',
            color: 'var(--text-primary)',
            transition: 'transform 0.15s',
          }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '12px',
              background: `${action.color}12`, display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 8px', fontSize: '22px',
            }}>
              {action.icon}
            </div>
            <p style={{ fontSize: '12px', fontWeight: 500 }}>{action.label}</p>
          </Link>
        ))}
      </div>

      {/* Recent Visits */}
      <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '12px', color: 'var(--text-primary)' }}>
        Recent Visits
      </h3>
      <div className="card" style={{
        textAlign: 'center',
        padding: '32px 16px',
        color: 'var(--text-tertiary)',
      }}>
        <div style={{ fontSize: '40px', marginBottom: '8px' }}>📋</div>
        <p style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-secondary)' }}>No visits yet</p>
        <p style={{ fontSize: '12px', marginTop: '4px' }}>Complete your morning declaration to start visiting stores</p>
      </div>
    </div>
  );
}
