import { Section } from 'Components/Section/Section';
import { LEVEL_LABEL } from 'Content/nav';
import { type SkillGroup, type SkillLevel } from 'Content/types';
import { Muted, VisuallyHidden } from 'Styles/primitives';

import * as S from './Skills.styles';

const LEVELS = Object.keys(LEVEL_LABEL) as SkillLevel[];

type Props = { skillGroups: SkillGroup[] };

export const Skills = ({ skillGroups }: Props) => (
	<Section id="skills" title="Skills">
		<Muted>Grouped by how I use them: daily use, working knowledge, or familiar from past projects.</Muted>
		<S.Groups>
			{skillGroups.map((group) => (
				<div key={group.title}>
					<h3>{group.title}</h3>
					<S.SkillList>
						{group.skills.map((skill) => (
							<S.Skill $level={skill.level} key={skill.name}>
								{skill.name}
								<VisuallyHidden> ({LEVEL_LABEL[skill.level]})</VisuallyHidden>
							</S.Skill>
						))}
					</S.SkillList>
				</div>
			))}
		</S.Groups>
		<S.Legend aria-hidden="true">
			{LEVELS.map((level) => (
				<S.Skill $level={level} key={level}>
					{LEVEL_LABEL[level]}
				</S.Skill>
			))}
		</S.Legend>
	</Section>
);
