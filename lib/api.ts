/**
 * Cliente API para el backend TheForceNavigator.
 * Usa NEXT_PUBLIC_API_URL (ej. http://localhost:3001).
 */

export type Ship = {
  id: number | string;
  name: string;
  model: string | null;
  manufacturer: string | null;
  class: string | null;
  length: string | null;
  crew: string | null;
  passengers: string | null;
};

export type Planet = {
  id: number | string;
  name: string;
  climate: string | null;
  terrain: string | null;
  population: string | null;
};

function getBaseUrl(): string {
  if (typeof window !== "undefined") {
    return process.env.NEXT_PUBLIC_API_URL || "";
  }
  return process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
}

export async function fetchShips(search?: string): Promise<Ship[]> {
  const base = getBaseUrl();
  const url = search?.trim()
    ? `${base}/ships?search=${encodeURIComponent(search.trim())}`
    : `${base}/ships`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Error al cargar naves");
  return res.json();
}

export async function fetchPlanets(search?: string): Promise<Planet[]> {
  const base = getBaseUrl();
  const url = search?.trim()
    ? `${base}/planets?search=${encodeURIComponent(search.trim())}`
    : `${base}/planets`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Error al cargar planetas");
  return res.json();
}

export async function fetchFleet(): Promise<{ ships: Ship[] }> {
  const base = getBaseUrl();
  const res = await fetch(`${base}/fleet`);
  if (!res.ok) throw new Error("Error al cargar flota");
  return res.json();
}

export async function addToFleet(ship: Ship): Promise<{ ships: Ship[]; message: string }> {
  const base = getBaseUrl();
  const res = await fetch(`${base}/fleet`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ship }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Error al añadir");
  return data;
}

export async function removeFromFleet(shipId: string | number): Promise<{ ships: Ship[]; message: string }> {
  const base = getBaseUrl();
  const res = await fetch(`${base}/fleet?id=${encodeURIComponent(String(shipId))}`, {
    method: "DELETE",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Error al eliminar");
  return data;
}
