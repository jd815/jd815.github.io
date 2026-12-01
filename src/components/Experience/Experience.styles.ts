import styled from 'styled-components';

import { spacing } from 'Styles/tokens';

export const RoleHeader = styled.header`
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	gap: ${spacing.spacing100} ${spacing.spacing400};
	margin-bottom: ${spacing.spacing400};
`;

export const EarlierTitle = styled.h3`
	margin-top: ${spacing.spacing600};
`;

export const Timeline = styled.ul`
	li {
		margin-bottom: ${spacing.spacing400};
	}

	p {
		margin: 0;
	}
`;
