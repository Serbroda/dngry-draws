const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Stellt einem internen Pfad den Basis-Pfad voran (z. B. /mtg-blog auf GitHub Pages). */
export function withBase(path: string): string {
	return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Entfernt den Basis-Pfad wieder, um Pfade unabhängig vom Hosting zu vergleichen. */
export function stripBase(pathname: string): string {
	const rest = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
	return rest.endsWith('/') ? rest : `${rest}/`;
}
