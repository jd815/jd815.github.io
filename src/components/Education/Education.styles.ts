import styled from 'styled-components';

import { spacing, WIDE_SCREEN } from 'Styles/tokens';

export const Entries = styled.ul`
	margin-bottom: ${spacing.spacing500};

	li {
		margin-bottom: ${spacing.spacing400};
	}

	p {
		margin: 0;
	}
`;

export const Columns = styled.div`
	display: grid;
	gap: ${spacing.spacing400};

	${WIDE_SCREEN} {
		grid-template-columns: repeat(2, 1fr);
	}

	li {
		margin-bottom: ${spacing.spacing100};
	}
`;
