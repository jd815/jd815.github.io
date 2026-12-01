import styled from 'styled-components';

import { colors, fontSize, radius, spacing } from 'Styles/tokens';

export const SkipLink = styled.a`
	position: absolute;
	top: -${spacing.spacing800};
	left: ${spacing.spacing400};
	z-index: 20;
	padding: ${spacing.spacing200} ${spacing.spacing400};
	border-radius: ${radius.medium};
	background: ${colors.accent};
	color: ${colors.onAccent};

	&:focus {
		top: ${spacing.spacing400};
	}
`;

export const Footer = styled.footer`
	margin-top: ${spacing.spacing600};
	padding: ${spacing.spacing600} 0;
	border-top: 1px solid ${colors.border};
	color: ${colors.muted};
	font-size: ${fontSize.small};
`;
