import { Section } from 'Components/Section/Section';
import { type Project } from 'Content/types';
import { Card, CardList, TagList } from 'Styles/primitives';

type Props = { projects: Project[] };

export const Projects = ({ projects }: Props) => (
	<Section id="projects" title="Projects">
		<CardList $columns={2}>
			{projects.map((project) => (
				<Card key={project.name}>
					<h3>
						<a href={project.url}>{project.name}</a>
					</h3>
					<p>{project.description}</p>
					<TagList aria-label="Technologies">
						{project.stack.map((tag) => (
							<li key={tag}>{tag}</li>
						))}
					</TagList>
				</Card>
			))}
		</CardList>
	</Section>
);
