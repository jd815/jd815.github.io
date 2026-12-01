import styled from 'styled-components';

import { colors, fontSize, layout, radius } from 'Styles/tokens';

export const Button = styled.button`
	width: ${layout.controlSize};
	height: ${layout.controlSize};
	border: 1px solid ${colors.border};
	border-radius: ${radius.round};
	background: ${colors.surface};
	color: ${colors.text};
	font-size: ${fontSize.subheading};
	cursor: pointer;

	@media print {
		display: none;
	}
`;
