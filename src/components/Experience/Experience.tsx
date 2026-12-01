import { Section } from 'Components/Section/Section';
import { type Role, type SideRole } from 'Content/types';
import { Card, CardList, Muted, Period, TagList } from 'Styles/primitives';

import * as S from './Experience.styles';

type Props = { earlierExperience: SideRole[]; roles: Role[] };

export const Experience = ({ earlierExperience, roles }: Props) => (
	<Section id="experience" title="Experience">
		{roles.map((role) => (
			<article key={role.company}>
				<S.RoleHeader>
					<h3>
						{role.title}, {role.company}
					</h3>
					<Period>
						{role.start} to {role.end}
					</Period>
				</S.RoleHeader>
				<CardList>
					{role.highlights.map((highlight) => (
						<Card key={highlight.title}>
							<h4>{highlight.title}</h4>
							<p>{highlight.summary}</p>
							<TagList aria-label="Technologies">
								{highlight.tags.map((tag) => (
									<li key={tag}>{tag}</li>
								))}
							</TagList>
						</Card>
					))}
				</CardList>
			</article>
		))}

		<S.EarlierTitle>Earlier experience</S.EarlierTitle>
		<S.Timeline>
			{earlierExperience.map((item) => (
				<li key={item.title}>
					<p>
						<strong>{item.title}</strong>, {item.organisation} <Period>({item.period})</Period>
					</p>
					<Muted>{item.summary}</Muted>
				</li>
			))}
		</S.Timeline>
	</Section>
);
