import { Contact } from 'Components/Contact/Contact';
import { Education } from 'Components/Education/Education';
import { Experience } from 'Components/Experience/Experience';
import { GameLauncher } from 'Components/GameLauncher/GameLauncher';
import { Header } from 'Components/Header/Header';
import { Hero } from 'Components/Hero/Hero';
import { Projects } from 'Components/Projects/Projects';
import { Skills } from 'Components/Skills/Skills';
import { cv } from 'Content/cv';
import { GlobalStyle } from 'Styles/globalStyle';
import { Container } from 'Styles/primitives';

import * as S from './App.styles';

const YEAR = new Date().getFullYear();

// The CV is static content, so it is imported once here and each section gets only the part it shows.
export const App = () => (
	<>
		<GlobalStyle />
		<S.SkipLink href="#main">Skip to content</S.SkipLink>
		<Header name={cv.name} />
		<Container as="main" id="main">
			<Hero headline={cv.headline} links={cv.links} location={cv.location} name={cv.name} summary={cv.summary} />
			<Experience earlierExperience={cv.earlierExperience} roles={cv.roles} />
			<Skills skillGroups={cv.skillGroups} />
			<Projects projects={cv.projects} />
			<Education education={cv.education} interests={cv.interests} languages={cv.languages} />
			<Contact links={cv.links} />
		</Container>
		<S.Footer>
			<Container>
				© {YEAR} {cv.name}. Built with React and TypeScript.
			</Container>
		</S.Footer>
		<GameLauncher />
	</>
);
