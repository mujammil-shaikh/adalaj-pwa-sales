export default function SEStoresPage() {
  return (
    <div style={{ padding: '16px', maxWidth: '500px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px' }}>My Stores</h1>
      <div className="card" style={{ textAlign: 'center', padding: '40px 16px', color: 'var(--text-tertiary)' }}>
        <div style={{ fontSize: '48px', marginBottom: '8px' }}>🏪</div>
        <p style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-secondary)' }}>No stores assigned</p>
        <p style={{ fontSize: '12px', marginTop: '4px' }}>Contact your SO for store assignments</p>
      </div>
    </div>
  );
}
