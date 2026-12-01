import styled from 'styled-components';

import { colors, fontSize, layout, NARROW_SCREEN, spacing } from 'Styles/tokens';

export const Header = styled.header`
	position: sticky;
	top: 0;
	z-index: 10;
	border-bottom: 1px solid ${colors.border};
	background: color-mix(in srgb, ${colors.background} 88%, transparent);
	backdrop-filter: blur(8px);

	@media print {
		display: none;
	}
`;

export const Inner = styled.div`
	display: flex;
	align-items: center;
	gap: ${spacing.spacing400};
	min-height: ${layout.headerHeight};
`;

export const Brand = styled.a`
	margin-right: auto;
	color: ${colors.text};
	font-weight: 700;
	text-decoration: none;
`;

export const NavList = styled.ul`
	display: flex;
	flex-wrap: wrap;
	gap: ${spacing.spacing400};

	a {
		color: ${colors.muted};
		font-size: ${fontSize.small};
		text-decoration: none;
	}

	a:hover {
		color: ${colors.text};
	}

	${NARROW_SCREEN} {
		display: none;
	}
`;
