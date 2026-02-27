import { HyperspaceLink } from "@/components/HyperspaceLink";

export default function Home() {
  return (
    <div className="panel-terminal border-terminal max-w-2xl p-6">
      <h1 className="mb-4 text-2xl tracking-wider text-terminal-text">
        &gt; BIENVENIDO AL SISTEMA
      </h1>
      <p className="mb-6 text-terminal-text-dim">
        Exploración de naves y planetas. Persistencia de flota activa.
      </p>
      <ul className="space-y-2 text-sm">
        <li>
          <HyperspaceLink href="/ships" className="hover:text-terminal-text">
            &gt; [ NAVES ] — Buscar y añadir naves a tu flota
          </HyperspaceLink>
        </li>
        <li>
          <HyperspaceLink href="/planets" className="hover:text-terminal-text">
            &gt; [ PLANETAS ] — Explorar planetas
          </HyperspaceLink>
        </li>
        <li>
          <HyperspaceLink href="/fleet" className="hover:text-terminal-text">
            &gt; [ MI FLOTA ] — Ver flota personal
          </HyperspaceLink>
        </li>
      </ul>
      <p className="mt-8 text-terminal-text-dim cursor-blink">
        &gt; Selecciona un comando_
      </p>
    </div>
  );
}
