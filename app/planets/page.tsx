"use client";

import { HyperspaceLink } from "@/components/HyperspaceLink";
import { fetchPlanets, type Planet } from "@/lib/api";
import { useCallback, useEffect, useState } from "react";

export default function PlanetsPage() {
  const [search, setSearch] = useState("");
  const [planets, setPlanets] = useState<Planet[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPlanets = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchPlanets(search || undefined);
      setPlanets(data);
    } catch {
      setPlanets([]);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    loadPlanets();
  }, [loadPlanets]);

  return (
    <div className="panel-terminal border-terminal max-w-3xl p-6">
      <h1 className="mb-4 text-2xl tracking-wider text-terminal-text">
        &gt; PLANETAS
      </h1>
      <p className="mb-4 text-terminal-text-dim">
        Catálogo de planetas. ({planets.length} registros.)
      </p>
      <label className="mb-4 block text-terminal-text-dim">
        &gt; Buscar (nombre, clima, terreno, población):
      </label>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Escribe aquí..."
        className="mb-6 w-full border-terminal bg-terminal-bg px-3 py-2 font-mono text-terminal-text placeholder:text-terminal-text-dim focus:outline-none focus:ring-1 focus:ring-terminal-border"
        aria-label="Buscar planetas"
      />
      {loading ? (
        <p className="mb-3 text-terminal-text-dim">&gt; Cargando planetas...</p>
      ) : (
        <p className="mb-3 text-terminal-text-dim">
          Mostrando {planets.length} resultado(s).
        </p>
      )}
      <ul className="space-y-3 text-sm">
        {planets.map((p) => (
          <li
            key={String(p.id)}
            className="border-terminal panel-terminal p-3 text-terminal-text"
          >
            <span className="font-bold text-terminal-text">[{p.name}]</span>
            <br />
            <span className="text-terminal-text-dim">
              Clima: {p.climate ?? "—"} · Terreno: {p.terrain ?? "—"}
            </span>
            <br />
            <span className="text-terminal-text-dim">
              Población: {p.population ?? "—"}
            </span>
          </li>
        ))}
      </ul>
      {!loading && planets.length === 0 && (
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
