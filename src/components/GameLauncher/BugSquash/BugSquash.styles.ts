import styled, { css, keyframes } from 'styled-components';

import { colors, fontFamily, fontSize, layout, radius, spacing } from 'Styles/tokens';

const wiggle = keyframes`
	0%, 100% { transform: translate(-50%, -50%) rotate(-8deg); }
	50% { transform: translate(-50%, -50%) rotate(8deg); }
`;

export const Game = styled.div`
	display: grid;
	gap: ${spacing.spacing400};
`;

export const Scoreboard = styled.dl`
	display: flex;
	flex-wrap: wrap;
	gap: ${spacing.spacing200} ${spacing.spacing600};
	margin: 0;

	div {
		display: flex;
		gap: ${spacing.spacing200};
	}

	dt {
		color: ${colors.muted};
	}

	dd {
		margin: 0;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}
`;

export const Editor = styled.div`
	position: relative;
	overflow: hidden;
	border-radius: ${radius.large};
	background: ${colors.editor};
	color: ${colors.editorText};
	font-family: ${fontFamily.code};
	font-size: ${fontSize.small};
`;

export const Lines = styled.ol`
	margin: 0;
	padding: ${spacing.spacing300} 0;
	list-style: none;
	counter-reset: line;
`;

export const Line = styled.li`
	position: relative;
	display: flex;
	align-items: center;
	height: ${layout.codeLineHeight};
	padding-right: ${spacing.spacing400};
	white-space: pre;
	counter-increment: line;

	&::before {
		content: counter(line);
		width: ${spacing.spacing700};
		padding-right: ${spacing.spacing400};
		color: ${colors.editorGutter};
		text-align: right;
		flex-shrink: 0;
	}
`;

export const Code = styled.code`
	overflow: hidden;
	text-overflow: ellipsis;
`;

export const Bug = styled.button<{ $column: number; $remaining: number }>`
	position: absolute;
	top: 50%;
	left: ${({ $column }) => $column * 100}%;
	display: grid;
	place-items: center;
	width: ${layout.bugSize};
	height: ${layout.bugSize};
	padding: 0;
	border: none;
	border-radius: ${radius.round};
	background: transparent;
	/* The bug reddens as its time runs out. */
	color: ${({ $remaining }) => ($remaining > 0.35 ? colors.bug : colors.danger)};
	cursor: crosshair;
	transform: translate(-50%, -50%);
	animation: ${wiggle} 0.4s ease-in-out infinite;

	svg {
		width: 100%;
		height: 100%;
	}

	&::after {
		position: absolute;
		inset: -3px;
		border-radius: ${radius.round};
		background: conic-gradient(currentColor ${({ $remaining }) => $remaining * 360}deg, transparent 0);
		content: '';
		mask: radial-gradient(circle, transparent 62%, #000 64%);
		opacity: 0.6;
	}

	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}
`;

export const Overlay = styled.div`
	position: absolute;
	inset: 0;
	display: grid;
	place-content: center;
	gap: ${spacing.spacing300};
	padding: ${spacing.spacing500};
	background: color-mix(in srgb, ${colors.editor} 82%, transparent);
	font-family: inherit;
	text-align: center;
`;

export const OverlayTitle = styled.p`
	margin: 0;
	font-size: ${fontSize.subheading};
	font-weight: 700;
`;

export const Hint = styled.p<{ $isCompact?: boolean }>`
	margin: 0;
	color: ${colors.muted};
	font-size: ${fontSize.small};

	${({ $isCompact }) =>
		$isCompact &&
		css`
			color: ${colors.editorGutter};
		`}
`;

export const StartButton = styled.button`
	justify-self: center;
	padding: ${spacing.spacing200} ${spacing.spacing500};
	border: none;
	border-radius: ${radius.pill};
	background: ${colors.accent};
	color: ${colors.onAccent};
	font: inherit;
	font-weight: 600;
	cursor: pointer;
`;
