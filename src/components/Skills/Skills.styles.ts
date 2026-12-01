import styled from 'styled-components';

import { type SkillLevel } from 'Content/types';
import { colors, fontSize, radius, spacing, WIDE_SCREEN } from 'Styles/tokens';

const LEVEL_COLOR: Record<SkillLevel, string> = {
	daily: colors.skillDaily,
	familiar: colors.skillFamiliar,
	working: colors.skillWorking,
};

export const Groups = styled.div`
	display: grid;
	gap: ${spacing.spacing500};
	margin-top: ${spacing.spacing400};

	${WIDE_SCREEN} {
		grid-template-columns: repeat(2, 1fr);
	}
`;

export const SkillList = styled.ul`
	display: flex;
	flex-wrap: wrap;
	gap: ${spacing.spacing200};
`;

export const Legend = styled(SkillList)`
	margin-top: ${spacing.spacing500};
	font-size: ${fontSize.small};

	@media print {
		display: none;
	}
`;

export const Skill = styled.li<{ $level: SkillLevel }>`
	padding: ${spacing.spacing100} ${spacing.spacing300};
	border: 1px solid ${colors.border};
	border-left: 4px solid ${({ $level }) => LEVEL_COLOR[$level]};
	border-radius: ${radius.medium};
	background: ${colors.surface};
	font-size: ${fontSize.small};
`;
