import styled from 'styled-components';

import { colors, fontSize, layout, radius, spacing, WIDE_SCREEN } from './tokens';

/** Small building blocks shared by every section. Section-specific styles live next to their component. */

export const Container = styled.div`
	width: min(100% - ${spacing.spacing600}, ${layout.maxContentWidth});
	margin-inline: auto;
`;

export const Muted = styled.p`
	color: ${colors.muted};
`;

export const Period = styled.span`
	color: ${colors.muted};
`;

export const VisuallyHidden = styled.span`
	position: absolute;
	width: 1px;
	height: 1px;
	margin: -1px;
	padding: 0;
	overflow: hidden;
	clip-path: inset(50%);
	white-space: nowrap;
	border: 0;
`;

export const CardList = styled.ul<{ $columns?: 1 | 2 }>`
	display: grid;
	gap: ${spacing.spacing400};

	${WIDE_SCREEN} {
		grid-template-columns: repeat(${({ $columns = 1 }) => $columns}, 1fr);
	}
`;

export const Card = styled.li`
	padding: ${spacing.spacing400} ${spacing.spacing500};
	border: 1px solid ${colors.border};
	border-radius: ${radius.large};
	background: ${colors.surface};

	h3,
	h4 {
		margin-bottom: ${spacing.spacing100};
	}

	p {
		color: ${colors.muted};
	}
`;

export const TagList = styled.ul`
	display: flex;
	flex-wrap: wrap;
	gap: ${spacing.spacing200};
	margin-top: ${spacing.spacing200};

	li {
		padding: ${spacing.spacing50} ${spacing.spacing300};
		border-radius: ${radius.pill};
		background: ${colors.tag};
		font-size: ${fontSize.tiny};
	}
`;

export const ButtonRow = styled.ul`
	display: flex;
	flex-wrap: wrap;
	gap: ${spacing.spacing300};
	margin-top: ${spacing.spacing500};

	@media print {
		display: none;
	}
`;

export const ButtonLink = styled.a`
	display: inline-block;
	padding: ${spacing.spacing200} ${spacing.spacing500};
	border-radius: ${radius.pill};
	background: ${colors.accent};
	color: ${colors.onAccent};
	font-weight: 600;
	text-decoration: none;

	&:hover {
		filter: brightness(1.08);
	}
`;
