import { ThemeToggle } from 'Components/ThemeToggle/ThemeToggle';
import { NAV_ITEMS } from 'Content/nav';
import { Container } from 'Styles/primitives';

import * as S from './Header.styles';

type Props = { name: string };

export const Header = ({ name }: Props) => (
	<S.Header>
		<Container as={S.Inner}>
			<S.Brand href="#top">{name}</S.Brand>
			<nav aria-label="Main">
				<S.NavList>
					{NAV_ITEMS.map((item) => (
						<li key={item.id}>
							<a href={`#${item.id}`}>{item.label}</a>
						</li>
					))}
				</S.NavList>
			</nav>
			<ThemeToggle />
		</Container>
	</S.Header>
);
