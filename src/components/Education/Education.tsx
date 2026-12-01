import { Section } from 'Components/Section/Section';
import { type Cv } from 'Content/types';
import { Muted, Period } from 'Styles/primitives';

import * as S from './Education.styles';

type Props = Pick<Cv, 'education' | 'interests' | 'languages'>;

export const Education = ({ education, interests, languages }: Props) => (
	<Section id="education" title="Education and more">
		<S.Entries>
			{education.map((item) => (
				<li key={item.qualification}>
					<p>
						<strong>{item.qualification}</strong> <Period>({item.period})</Period>
					</p>
					<Muted>{item.institution}</Muted>
				</li>
			))}
		</S.Entries>
		<S.Columns>
			<div>
				<h3>Languages</h3>
				<ul>
					{languages.map((language) => (
						<li key={language.name}>
							{language.name}: {language.level}
						</li>
					))}
				</ul>
			</div>
			<div>
				<h3>Beyond work</h3>
				<ul>
					{interests.map((interest) => (
						<li key={interest}>{interest}</li>
					))}
				</ul>
			</div>
		</S.Columns>
	</Section>
);
