import { type ReactNode } from 'react';

import * as S from './Section.styles';

type Props = { children: ReactNode; id: string; title: string };

export const Section = ({ children, id, title }: Props) => (
	<S.Section aria-labelledby={`${id}-title`} id={id}>
		<S.Title id={`${id}-title`}>{title}</S.Title>
		{children}
	</S.Section>
);
