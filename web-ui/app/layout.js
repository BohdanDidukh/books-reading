'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getUser, logout } from '../lib/auth';

export default function RootLayout({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(getUser());
  }, []);

  return (
    <html>
      <body style={{ fontFamily: 'Arial' }}>
        <header style={{ padding: 15, borderBottom: '1px solid #ccc' }}>
          <Link href="/">📚 Online Reading</Link>

          <span style={{ float: 'right' }}>
            {!user && (
              <>
                <Link href="/login">Login</Link>{' | '}
                <Link href="/register">Register</Link>
              </>
            )}

            {user && (
              <>
                <Link href="/profile">{user.name}</Link>{' '}
                <button onClick={() => { logout(); location.href = '/'; }}>
                  Logout
                </button>
              </>
            )}
          </span>
        </header>

        <main style={{ padding: 20 }}>{children}</main>
      </body>
    </html>
  );
}
