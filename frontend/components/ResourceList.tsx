"use client";

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';

export function ResourceList({ token, refreshKey = 0 }: { token: string; refreshKey?: number }) {
  const [items, setItems] = useState<any[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        // Demo: consultar /fincas (ajusta si tu recurso preferido es otro)
        const data = await apiFetch('/fincas', {
          method: 'GET',
          headers: { Authorization: `Bearer ${token}` },
        });
        if (Array.isArray(data)) {
          setItems(data);
        } else if (data?.items && Array.isArray(data.items)) {
          setItems(data.items);
        } else {
          setItems([]);
        }
      } catch (err: any) {
        setError(err?.message ?? 'Error al cargar recursos');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [token, refreshKey]);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p style={{ color: 'crimson' }}>Error: {error}</p>;
  if (!items) return null;

  return (
    <div>
      {items.length === 0 ? (
        <p>No hay elementos para mostrar.</p>
      ) : (
        <ul>
          {items.map((it, idx) => (
            <li key={it.id ?? idx}>
              <pre style={{ whiteSpace: 'pre-wrap' }}>{JSON.stringify(it, null, 2)}</pre>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
