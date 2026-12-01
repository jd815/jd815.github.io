import { createGlobalStyle } from 'styled-components';

import { colors, layout, radius, spacing } from './tokens';

export const GlobalStyle = createGlobalStyle`
	:root {
		--color-accent: #1f5fbf;
		--color-background: #fbfbfa;
		--color-border: #e3e5ea;
		--color-bug: #c2410c;
		--color-danger: #b42318;
		--color-editor: #1e2230;
		--color-editor-gutter: #6b7387;
		--color-editor-text: #d7dbe6;
		--color-muted: #5b6270;
		--color-on-accent: #ffffff;
		--color-skill-daily: #1f5fbf;
		--color-skill-familiar: #8a8f9a;
		--color-skill-working: #4f8f6f;
		--color-surface: #ffffff;
		--color-tag: #eef2fa;
		--color-text: #1c1f26;
		color-scheme: light;
	}

	:root[data-theme='dark'] {
		--color-accent: #7aa7f0;
		--color-background: #11141a;
		--color-border: #272c36;
		--color-bug: #fb923c;
		--color-danger: #f97066;
		--color-editor: #0b0d12;
		--color-editor-gutter: #5d6475;
		--color-editor-text: #d7dbe6;
		--color-muted: #9aa1ae;
		--color-on-accent: #0c1018;
		--color-skill-daily: #7aa7f0;
		--color-skill-familiar: #8b92a0;
		--color-skill-working: #6fc29a;
		--color-surface: #181c24;
		--color-tag: #212733;
		--color-text: #e8eaee;
		color-scheme: dark;
	}

	*, *::before, *::after {
		box-sizing: border-box;
	}

	html {
		scroll-behavior: smooth;
		scroll-padding-top: calc(${layout.headerHeight} + ${spacing.spacing400});
	}

	body {
		margin: 0;
		background: ${colors.background};
		color: ${colors.text};
		font: 1rem/1.65 system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	h1, h2, h3, h4 {
		margin: 0 0 ${spacing.spacing200};
		line-height: 1.2;
	}

	p {
		margin: 0 0 ${spacing.spacing300};
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	a {
		color: ${colors.accent};
		text-underline-offset: 3px;
	}

	a:focus-visible,
	button:focus-visible {
		outline: 3px solid ${colors.accent};
		outline-offset: 3px;
		border-radius: ${radius.medium};
	}

	@media (prefers-reduced-motion: reduce) {
		html {
			scroll-behavior: auto;
		}
	}

	@media print {
		:root,
		:root[data-theme='dark'] {
			--color-accent: #000;
			--color-background: #fff;
			--color-border: #ccc;
			--color-muted: #333;
			--color-surface: #fff;
			--color-text: #000;
		}

		a {
			text-decoration: none;
		}
	}
`;
