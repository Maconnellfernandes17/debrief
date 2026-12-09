'use client';

import { FormEvent, useState } from 'react';

export default function AuthForm() {
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [invite, setInvite] = useState('');
  const [needInvite, setNeedInvite] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      const res = await fetch(mode === 'in' ? '/api/auth/login' : '/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ name, email, password, invite }),
      });
      const j = await res.json().catch(() => ({}));
      if (res.ok) {
        window.location.href = '/app';
        return;
      }
      if (j.code === 'invite_required') setNeedInvite(true);
      setError(j.error || 'That did not work. Try again.');
    } catch {
      setError('You appear to be offline. Connect and try again.');
    }
    setBusy(false);
  }

  return (
    <main className="auth">
      <div className="auth-card">
        <h1 className="auth-brand">Debrief</h1>
        <p className="auth-sub">Talk through every session. Watch your game improve.</p>
        <div className="auth-tabs" role="group" aria-label="Sign in or create an account">
          <button type="button" aria-pressed={mode === 'in'} onClick={() => { setMode('in'); setError(''); }}>Sign in</button>
          <button type="button" aria-pressed={mode === 'up'} onClick={() => { setMode('up'); setError(''); }}>Create account</button>
        </div>
        <form onSubmit={submit} noValidate>
          {error && <p className="auth-err" role="alert">{error}</p>}
          {mode === 'up' && (
            <label>
              <span>Your name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={40} required />
            </label>
          )}
          <label>
            <span>Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" inputMode="email" required />
          </label>
          <label>
            <span>Password{mode === 'up' ? ' (8 characters or more)' : ''}</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === 'up' ? 'new-password' : 'current-password'} required />
          </label>
          {mode === 'up' && needInvite && (
            <label>
              <span>Invite code</span>
              <input value={invite} onChange={(e) => setInvite(e.target.value)} autoComplete="off" required />
            </label>
          )}
          <button className="auth-go" type="submit" disabled={busy}>
            {busy ? 'One moment…' : mode === 'in' ? 'Sign in' : 'Create account'}
          </button>
        </form>
        <p className="auth-note">Your logs are private to your account.</p>
      </div>
    </main>
  );
}
