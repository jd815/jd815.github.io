import styled from 'styled-components';

import { colors, fontSize, spacing } from 'Styles/tokens';

export const Hero = styled.section`
	padding: clamp(${spacing.spacing700}, 10vw, ${spacing.spacing800}) 0 ${spacing.spacing600};
`;

export const Eyebrow = styled.p`
	color: ${colors.accent};
	font-size: ${fontSize.eyebrow};
	font-weight: 600;
	letter-spacing: 0.04em;
	text-transform: uppercase;
`;

export const Name = styled.h1`
	font-size: ${fontSize.name};
	letter-spacing: -0.02em;
`;

export const Lead = styled.p`
	max-width: 42rem;
	margin-top: ${spacing.spacing400};
	color: ${colors.muted};
	font-size: ${fontSize.lead};
`;
