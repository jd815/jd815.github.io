import styled from 'styled-components';

import { colors, fontSize, spacing } from 'Styles/tokens';

export const Section = styled.section`
	padding: ${spacing.spacing600} 0;
	border-top: 1px solid ${colors.border};

	@media print {
		padding: ${spacing.spacing400} 0;
		break-inside: avoid;
	}
`;

export const Title = styled.h2`
	margin-bottom: ${spacing.spacing500};
	font-size: ${fontSize.heading};
`;
