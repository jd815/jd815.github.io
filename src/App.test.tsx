import { render, screen, within } from '@testing-library/react';

import { cv } from 'Content/cv';
import { NAV_ITEMS } from 'Content/nav';

import { App } from './App';

describe(App.name, () => {
	it('shows the name as the only top-level heading', () => {
		render(<App />);

		const headings = screen.getAllByRole('heading', { level: 1 });

		expect(headings).toHaveLength(1);
		expect(headings[0]).toHaveTextContent(cv.name);
	});

	it('links every menu item to a section on the page', () => {
		render(<App />);

		const nav = screen.getByRole('navigation', { name: 'Main' });

		NAV_ITEMS.forEach(({ id, label }) => {
			expect(within(nav).getByRole('link', { name: label })).toHaveAttribute('href', `#${id}`);
			expect(document.getElementById(id)).not.toBeNull();
		});
	});

	it('lists every experience highlight and links every project', () => {
		render(<App />);

		cv.roles.forEach((role) => {
			role.highlights.forEach((highlight) => {
				expect(screen.getByRole('heading', { name: highlight.title })).toBeInTheDocument();
			});
		});
		cv.projects.forEach((project) => {
			expect(screen.getByRole('link', { name: project.name })).toHaveAttribute('href', project.url);
		});
	});

	it('reads out each skill level to screen readers', () => {
		render(<App />);

		expect(screen.getAllByText(/\(Daily use\)/).length).toBeGreaterThan(0);
	});

	it('lets keyboard users skip to the main content', () => {
		render(<App />);

		expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main');
	});
});
