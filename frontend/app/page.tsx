"use client";

import { useEffect, useState } from 'react';
import { LoginForm } from '@/components/LoginForm';
import { ResourceList } from '@/components/ResourceList';
import { CreateFincaForm } from '@/components/CreateFincaForm';

export default function HomePage() {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const t = window.localStorage.getItem('access_token');
    if (t) setToken(t);
  }, []);

  const onLogin = (t: string) => {
    window.localStorage.setItem('access_token', t);
    setToken(t);
  };

  const onLogout = () => {
    window.localStorage.removeItem('access_token');
    setToken(null);
  };

  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <section>
      {!token ? (
        <LoginForm onLogin={onLogin} />
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ marginBottom: 16 }}>Recursos (demo: fincas)</h2>
            <button onClick={onLogout}>Cerrar sesión</button>
          </div>
          <CreateFincaForm
            token={token}
            onCreated={() => setRefreshKey((k) => k + 1)}
          />
          <ResourceList token={token} refreshKey={refreshKey} />
        </div>
      )}
    </section>
  );
}
