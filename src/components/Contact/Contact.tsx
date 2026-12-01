import { LinkButtons } from 'Components/LinkButtons/LinkButtons';
import { Section } from 'Components/Section/Section';
import { type Link } from 'Content/types';

type Props = { links: Link[] };

export const Contact = ({ links }: Props) => (
	<Section id="contact" title="Contact">
		<p>I&apos;m open to new backend and full-stack roles. The quickest way to reach me:</p>
		<LinkButtons links={links} />
	</Section>
);
