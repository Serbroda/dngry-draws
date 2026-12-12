/** Die fünf Mana-Farben in der üblichen Reihenfolge (WUBRG). */
export const MANA_COLORS = ['W', 'U', 'B', 'R', 'G'] as const;
export type ManaColor = (typeof MANA_COLORS)[number];

export const COLOR_NAMES: Record<ManaColor, string> = {
	W: 'Weiß',
	U: 'Blau',
	B: 'Schwarz',
	R: 'Rot',
	G: 'Grün',
};

/** CSS-Wert für den Kartenrahmen: einfarbig, Verlauf bei mehreren Farben, grau bei farblos. */
export function frame(colors: readonly ManaColor[]): string {
	if (colors.length === 0) return 'var(--mana-c)';
	const vars = colors.map((c) => `var(--mana-${c.toLowerCase()})`);
	return vars.length === 1 ? vars[0] : `linear-gradient(135deg, ${vars.join(', ')})`;
}
