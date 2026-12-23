'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAdmin } from '@/components/admin/AdminProvider';

export default function AdminLoginPage() {
  const admin = useAdmin();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      await admin.login(email.trim(), password);
      router.replace('/admin/doctors');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not sign in. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login">
      <form className="lcard" id="loginF" onSubmit={submit}>
        <div className="brandrow">
          <Image
            src="/images/mgrh-logo-tight.webp"
            alt="Morarji Gokuldas Rural Hospital"
            width={186}
            height={188}
            style={{ height: 48, width: 'auto', objectFit: 'contain' }}
            priority
          />
          <div>
            <b style={{ fontSize: 18 }}>Morarji Gokuldas Rural Hospital</b>
            <small>Website content admin</small>
          </div>
        </div>
        <h1>Sign in</h1>
        <div className="fld" style={{ margin: 0 }}>
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div className="fld" style={{ margin: 0 }}>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {error && <p className="err" role="alert">{error}</p>}
        <button className="btn pri" type="submit" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
        <p className="hint">
          Sign in with your hospital admin account.
        </p>
      </form>
    </div>
  );
}
