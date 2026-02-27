"use client";

import { HyperspaceLink } from "@/components/HyperspaceLink";
import { fetchFleet, removeFromFleet, type Ship } from "@/lib/api";
import { useCallback, useEffect, useState } from "react";

export default function FleetPage() {
  const [ships, setShips] = useState<Ship[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);

  const loadFleet = useCallback(async () => {
    setLoading(true);
    try {
      const { ships: data } = await fetchFleet();
      setShips(data);
    } catch {
      setShips([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFleet();
  }, [loadFleet]);

  async function handleRemoveFromFleet(id: string | number) {
    setMessage(null);
    try {
      const data = await removeFromFleet(id);
      setShips(data.ships);
      setMessage(data.message ?? "Nave eliminada");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Error al eliminar");
    }
  }

  return (
    <div className="panel-terminal border-terminal max-w-3xl p-6">
      <h1 className="mb-4 text-2xl tracking-wider text-terminal-text">
        &gt; MI FLOTA
      </h1>
      <p className="mb-4 text-terminal-text-dim">
        Flota personal. Persistencia en backend (PostgreSQL).
      </p>
      {message && (
        <p className="mb-4 text-terminal-text-dim">&gt; {message}</p>
      )}
      {loading ? (
        <p className="text-terminal-text-dim">&gt; Cargando...</p>
      ) : ships.length === 0 ? (
        <p className="mb-4 text-terminal-text-dim">
          &gt; No hay naves en la flota. Añade desde [ NAVES ].
        </p>
      ) : (
        <ul className="space-y-3 text-sm">
          {ships.map((s) => (
            <li
              key={String(s.id)}
              className="border-terminal panel-terminal flex flex-wrap items-center justify-between gap-2 p-3 text-terminal-text"
            >
              <div>
                <span className="font-bold text-terminal-text">[{s.name}]</span>
                <br />
                <span className="text-terminal-text-dim">
                  Modelo: {s.model ?? "—"} · Clase: {s.class ?? "—"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveFromFleet(s.id)}
                className="border-terminal bg-terminal-bg px-3 py-1 text-terminal-text hover:bg-terminal-border hover:text-terminal-bg focus:outline-none focus:ring-1 focus:ring-terminal-border"
              >
                [ QUITAR ]
              </button>
            </li>
          ))}
        </ul>
      )}
      <HyperspaceLink
        href="/"
        className="mt-6 inline-block text-sm hover:text-terminal-text"
      >
        &gt; [ VOLVER A INICIO ]
      </HyperspaceLink>
    </div>
  );
}
