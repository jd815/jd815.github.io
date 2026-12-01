import { LinkButtons } from 'Components/LinkButtons/LinkButtons';
import { type Cv } from 'Content/types';

import * as S from './Hero.styles';

type Props = Pick<Cv, 'headline' | 'links' | 'location' | 'name' | 'summary'>;

export const Hero = ({ headline, links, location, name, summary }: Props) => (
	<S.Hero aria-labelledby="hero-name" id="top">
		<S.Eyebrow>
			{headline} · {location}
		</S.Eyebrow>
		<S.Name id="hero-name">{name}</S.Name>
		<S.Lead>{summary}</S.Lead>
		<LinkButtons links={links} />
	</S.Hero>
);
