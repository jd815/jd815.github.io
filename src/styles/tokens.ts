/**
 * Design tokens. Colours point at CSS custom properties (defined in globalStyle) so light and dark mode switch
 * in one place; everything else is a fixed scale. Use these instead of literal values in components.
 */
export const colors = {
	accent: 'var(--color-accent)',
	background: 'var(--color-background)',
	border: 'var(--color-border)',
	bug: 'var(--color-bug)',
	danger: 'var(--color-danger)',
	editor: 'var(--color-editor)',
	editorGutter: 'var(--color-editor-gutter)',
	editorText: 'var(--color-editor-text)',
	muted: 'var(--color-muted)',
	onAccent: 'var(--color-on-accent)',
	skillDaily: 'var(--color-skill-daily)',
	skillFamiliar: 'var(--color-skill-familiar)',
	skillWorking: 'var(--color-skill-working)',
	surface: 'var(--color-surface)',
	tag: 'var(--color-tag)',
	text: 'var(--color-text)',
} as const;

export const spacing = {
	spacing50: '2px',
	spacing100: '4px',
	spacing200: '8px',
	spacing300: '12px',
	spacing400: '16px',
	spacing500: '24px',
	spacing600: '32px',
	spacing700: '48px',
	spacing800: '96px',
} as const;

export const radius = { large: '12px', medium: '8px', pill: '999px', round: '50%' } as const;

export const fontSize = {
	body: '1rem',
	eyebrow: '0.82rem',
	heading: '1.6rem',
	lead: '1.15rem',
	name: 'clamp(2.2rem, 6vw, 3.4rem)',
	small: '0.9rem',
	subheading: '1.15rem',
	tiny: '0.8rem',
} as const;

export const layout = {
	bugSize: '32px',
	codeLineHeight: '40px',
	controlSize: '36px',
	dialogWidth: '680px',
	headerHeight: '56px',
	maxContentWidth: '896px',
} as const;

export const fontFamily = {
	code: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace",
} as const;

/** Two-column layouts start here. */
export const WIDE_SCREEN = '@media (min-width: 640px)';

/** Below this the header drops its section links. */
export const NARROW_SCREEN = '@media (max-width: 639px)';
