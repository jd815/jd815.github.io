import styled from 'styled-components';

import { colors, fontSize, layout, radius, spacing } from 'Styles/tokens';

export const LaunchButton = styled.button`
	position: fixed;
	right: ${spacing.spacing400};
	bottom: ${spacing.spacing400};
	z-index: 15;
	display: flex;
	align-items: center;
	gap: ${spacing.spacing200};
	padding: ${spacing.spacing200} ${spacing.spacing400};
	border: 1px solid ${colors.border};
	border-radius: ${radius.pill};
	background: ${colors.surface};
	box-shadow: 0 4px 16px rgb(0 0 0 / 12%);
	color: ${colors.text};
	font: inherit;
	font-size: ${fontSize.small};
	cursor: pointer;

	svg {
		width: 18px;
		height: 18px;
		color: ${colors.bug};
	}

	@media print {
		display: none;
	}
`;

export const Dialog = styled.dialog`
	width: min(100% - ${spacing.spacing600}, ${layout.dialogWidth});
	padding: ${spacing.spacing500};
	border: 1px solid ${colors.border};
	border-radius: ${radius.large};
	background: ${colors.surface};
	color: ${colors.text};

	&::backdrop {
		background: rgb(0 0 0 / 45%);
	}
`;

export const DialogHeader = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: ${spacing.spacing400};

	h2 {
		margin: 0;
	}
`;

export const CloseButton = styled.button`
	width: ${layout.controlSize};
	height: ${layout.controlSize};
	border: 1px solid ${colors.border};
	border-radius: ${radius.round};
	background: transparent;
	color: ${colors.text};
	font-size: ${fontSize.subheading};
	cursor: pointer;
`;
