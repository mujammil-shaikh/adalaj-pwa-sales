'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useAuthStore } from '@/lib/stores/auth';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuthStore();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const supabase = createClient();

      // Auth with email constructed from phone
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: `${phone}@adalaj.app`,
        password,
      });

      if (authError) {
        setError('Invalid phone number or password');
        setLoading(false);
        return;
      }

      // Fetch user profile
      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('auth_user_id', authData.user.id)
        .single();

      if (!profile) {
        setError('User profile not found. Contact admin.');
        setLoading(false);
        return;
      }

      setUser(profile);

      // Route by role
      const roleRoutes: Record<string, string> = {
        SE: '/se/home',
        SO: '/so/home',
        ADMIN: '/admin/overview',
        ASM: '/so/home',
        RSM: '/so/home',
        HEAD: '/admin/overview',
      };
      router.push(roleRoutes[profile.role] || '/se/home');
    } catch {
      setError('Connection error. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100dvh',
      background: 'linear-gradient(180deg, #FEF4EF 0%, #F9FAFB 40%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
    }}>
      {/* Logo & Brand */}
      <div style={{
        textAlign: 'center',
        marginBottom: '40px',
        animation: 'fadeIn 0.5s ease-out',
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '20px',
          background: 'linear-gradient(135deg, #E65A1E, #C44A14)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px',
          boxShadow: '0 8px 24px rgba(230, 90, 30, 0.25)',
        }}>
          <span style={{ fontSize: '32px', fontWeight: 800, color: '#fff' }}>A</span>
        </div>
        <h1 style={{
          fontSize: '24px',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: '4px',
        }}>
          Adalaj Foods
        </h1>
        <p style={{
          fontSize: '14px',
          color: 'var(--text-secondary)',
        }}>
          Sales Force Automation
        </p>
      </div>

      {/* Login Form */}
      <form onSubmit={handleLogin} style={{
        width: '100%',
        maxWidth: '380px',
        animation: 'fadeIn 0.6s ease-out',
      }}>
        <div className="card" style={{
          padding: '24px',
          boxShadow: 'var(--shadow-lg)',
          border: 'none',
        }}>
          <h2 style={{
            fontSize: '18px',
            fontWeight: 600,
            marginBottom: '20px',
            color: 'var(--text-primary)',
          }}>
            Sign In
          </h2>

          {/* Phone */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '13px',
              fontWeight: 500,
              color: 'var(--text-secondary)',
              marginBottom: '6px',
            }}>
              Phone Number
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-tertiary)',
                fontSize: '15px',
              }}>
                +91
              </span>
              <input
                id="login-phone"
                type="tel"
                className="input"
                placeholder="Enter mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                style={{ paddingLeft: '48px' }}
                required
                autoComplete="tel"
              />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              fontSize: '13px',
              fontWeight: 500,
              color: 'var(--text-secondary)',
              marginBottom: '6px',
            }}>
              Password
            </label>
            <input
              id="login-password"
              type="password"
              className="input"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          {/* Error */}
          {error && (
            <div style={{
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--danger-light)',
              color: 'var(--danger)',
              fontSize: '13px',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm-.75 4.25a.75.75 0 011.5 0v3a.75.75 0 01-1.5 0v-3zm.75 6.25a.75.75 0 100-1.5.75.75 0 000 1.5z"/>
              </svg>
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            id="login-submit"
            type="submit"
            className="btn btn-primary"
            disabled={loading || phone.length < 10}
            style={{
              width: '100%',
              height: '48px',
              fontSize: '15px',
              opacity: loading || phone.length < 10 ? 0.6 : 1,
              position: 'relative',
            }}
          >
            {loading ? (
              <div style={{
                width: '20px',
                height: '20px',
                border: '2px solid rgba(255,255,255,0.3)',
                borderTopColor: '#fff',
                borderRadius: '50%',
                animation: 'spin 0.6s linear infinite',
              }} />
            ) : 'Sign In'}
          </button>
        </div>

        {/* Footer */}
        <p style={{
          textAlign: 'center',
          fontSize: '12px',
          color: 'var(--text-tertiary)',
          marginTop: '24px',
        }}>
          Adalaj Foods Sales App v1.0.0
        </p>
      </form>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
