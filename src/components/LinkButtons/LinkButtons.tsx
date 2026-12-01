import { type Link } from 'Content/types';
import { ButtonLink, ButtonRow } from 'Styles/primitives';

type Props = { links: Link[] };

export const LinkButtons = ({ links }: Props) => (
	<ButtonRow>
		{links.map((link) => (
			<li key={link.label}>
				<ButtonLink href={link.href}>{link.label}</ButtonLink>
			</li>
		))}
	</ButtonRow>
);
