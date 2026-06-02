'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';

export default function AuthCallback() {
  const router = useRouter();
  const hasProcessed = useRef(false);

  const processAuth = useCallback(async () => {
    try {
      const hash = window.location.hash;
      const params = new URLSearchParams(hash.substring(1));
      const sessionId = params.get('session_id');

      if (!sessionId) {
        throw new Error('No session_id found');
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/google/callback`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ session_id: sessionId })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      window.history.replaceState(null, '', '/auth/callback');
      router.push('/dashboard');
    } catch (error) {
      router.push('/login?error=auth_failed');
    }
  }, [router]);

  useEffect(() => {
    if (hasProcessed.current) return;
    hasProcessed.current = true;
    processAuth();
  }, [processAuth]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-blue-50 to-teal-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-teal-600 mx-auto mb-4"></div>
        <p className="text-xl font-semibold text-gray-700">Completing authentication...</p>
      </div>
    </div>
  );
}
