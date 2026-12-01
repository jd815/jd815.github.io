/** A small beetle drawn in SVG, so it looks the same on every platform (emoji don't). */
export const BugIcon = () => (
	<svg aria-hidden="true" focusable="false" viewBox="0 0 32 32">
		<g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2">
			<path d="M9 12 4 9M9 17H3M9 22l-5 3M23 12l5-3M23 17h6M23 22l5 3M13 7l-2-3M19 7l2-3" />
		</g>
		<ellipse cx="16" cy="18" fill="currentColor" rx="7" ry="9" />
		<circle cx="16" cy="9" fill="currentColor" r="4" />
		<path d="M16 10v17" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" />
	</svg>
);
