"use client";

import { HyperspaceLink } from "@/components/HyperspaceLink";
import {
  fetchShips,
  fetchFleet,
  addToFleet,
  type Ship,
} from "@/lib/api";
import { useCallback, useEffect, useState } from "react";

function shipId(s: Ship): string {
  return String(s.id);
}

export default function ShipsPage() {
  const [search, setSearch] = useState("");
  const [ships, setShips] = useState<Ship[]>([]);
  const [loadingShips, setLoadingShips] = useState(true);
  const [fleetIds, setFleetIds] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState<string | null>(null);

  const loadShips = useCallback(async () => {
    setLoadingShips(true);
    try {
      const data = await fetchShips(search || undefined);
      setShips(data);
    } catch {
      setShips([]);
    } finally {
      setLoadingShips(false);
    }
  }, [search]);

  const loadFleetIds = useCallback(async () => {
    try {
      const { ships: fleetShips } = await fetchFleet();
      setFleetIds(new Set(fleetShips.map((s) => shipId(s))));
    } catch {
      setFleetIds(new Set());
    }
  }, []);

  useEffect(() => {
    loadShips();
  }, [loadShips]);

  useEffect(() => {
    loadFleetIds();
  }, [loadFleetIds]);

  async function handleAddToFleet(ship: Ship) {
    setStatus(null);
    try {
      const data = await addToFleet(ship);
      setFleetIds(new Set(data.ships.map((s) => shipId(s))));
      setStatus(data.message ?? "Añadida");
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Error al añadir");
    }
  }

  return (
    <div className="panel-terminal border-terminal max-w-3xl p-6">
      <h1 className="mb-4 text-2xl tracking-wider text-terminal-text">
        &gt; NAVES
      </h1>
      <p className="mb-4 text-terminal-text-dim">
        Catálogo de naves. ({ships.length} registros.)
      </p>
      {status && (
        <p className="mb-4 text-terminal-text-dim">&gt; {status}</p>
      )}
      <label className="mb-4 block text-terminal-text-dim">
        &gt; Buscar (nombre, modelo, fabricante, clase):
      </label>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Escribe aquí..."
        className="mb-6 w-full border-terminal bg-terminal-bg px-3 py-2 font-mono text-terminal-text placeholder:text-terminal-text-dim focus:outline-none focus:ring-1 focus:ring-terminal-border"
        aria-label="Buscar naves"
      />
      {loadingShips ? (
        <p className="mb-3 text-terminal-text-dim">&gt; Cargando naves...</p>
      ) : (
        <p className="mb-3 text-terminal-text-dim">
          Mostrando {ships.length} resultado(s).
        </p>
      )}
      <ul className="space-y-3 text-sm">
        {ships.map((s) => {
          const inFleet = fleetIds.has(shipId(s));
          return (
            <li
              key={shipId(s)}
              className="border-terminal panel-terminal flex flex-wrap items-start justify-between gap-2 p-3 text-terminal-text"
            >
              <div>
                <span className="font-bold text-terminal-text">[{s.name}]</span>
                <br />
                <span className="text-terminal-text-dim">
                  Modelo: {s.model ?? "—"} · Clase: {s.class ?? "—"} · Fabricante: {s.manufacturer ?? "—"}
                </span>
                <br />
                <span className="text-terminal-text-dim">
                  Longitud: {s.length ?? "—"}m · Tripulación: {s.crew ?? "—"} · Pasajeros: {s.passengers ?? "—"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleAddToFleet(s)}
                disabled={inFleet}
                className="shrink-0 border-terminal bg-terminal-bg px-3 py-1 text-terminal-text hover:bg-terminal-border hover:text-terminal-bg disabled:opacity-50 disabled:hover:bg-terminal-bg disabled:hover:text-terminal-text focus:outline-none focus:ring-1 focus:ring-terminal-border"
              >
                {inFleet ? "[ EN FLOTA ]" : "[ AÑADIR A FLOTA ]"}
              </button>
            </li>
          );
        })}
      </ul>
      {!loadingShips && ships.length === 0 && (
        <p className="mt-4 text-terminal-text-dim">
          &gt; Sin resultados. Ajusta la búsqueda.
        </p>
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
