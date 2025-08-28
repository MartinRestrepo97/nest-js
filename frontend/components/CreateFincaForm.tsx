"use client";

import { useState } from 'react';
import { apiFetch } from '@/lib/api';

export function CreateFincaForm({ token, onCreated }: { token: string; onCreated?: () => void }) {
  const [nombre, setNombre] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [propietario, setPropietario] = useState('');
  const [imagen, setImagen] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = nombre.length >= 3 && ubicacion.length >= 3 && propietario.length >= 3;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    setError(null);
    try {
      await apiFetch('/fincas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ nombre, ubicacion, propietario, imagen }),
      });
      setNombre('');
      setUbicacion('');
      setPropietario('');
      setImagen('');
      onCreated?.();
    } catch (err: any) {
      setError(err?.message ?? 'Error creando finca');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
      <h3 style={{ margin: 0 }}>Crear finca (demo)</h3>
      <input placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
      <input placeholder="Ubicación" value={ubicacion} onChange={(e) => setUbicacion(e.target.value)} required />
      <input placeholder="Propietario" value={propietario} onChange={(e) => setPropietario(e.target.value)} required />
      <input placeholder="Imagen (URL opcional)" value={imagen} onChange={(e) => setImagen(e.target.value)} />
      <button type="submit" disabled={loading || !canSubmit}>
        {loading ? 'Creando...' : 'Crear'}
      </button>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
    </form>
  );
}
