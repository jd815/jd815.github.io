import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { GAME_CONFIG } from 'Utils/bugSquash';

import { BugSquash } from './BugSquash';

// Always pick the first free line, so tests know where the bug appears.
const firstLine = () => 0;

/** Moves the fake clock forward one animation frame at a time. */
const playFor = (totalMs: number) => {
	act(() => {
		for (let elapsed = 0; elapsed < totalMs; elapsed += 16) {
			vi.advanceTimersByTime(16);
		}
	});
};

describe(BugSquash.name, () => {
	beforeEach(() => {
		vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance', 'Date'] });
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it('scores a point when a bug is clicked', async () => {
		const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
		render(<BugSquash random={firstLine} />);

		await user.click(screen.getByRole('button', { name: 'Start' }));
		playFor(GAME_CONFIG.spawnEveryMs.start + 50);
		await user.click(screen.getByRole('button', { name: 'Squash bug on line 1' }));

		expect(screen.getByText('Squashed').nextSibling).toHaveTextContent('1');
		expect(screen.queryByRole('button', { name: /Squash bug/ })).not.toBeInTheDocument();
	});

	it('squashes a bug with its line number key', async () => {
		const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
		render(<BugSquash random={firstLine} />);

		await user.click(screen.getByRole('button', { name: 'Start' }));
		playFor(GAME_CONFIG.spawnEveryMs.start + 50);
		await user.keyboard('1');

		expect(screen.getByText('Squashed').nextSibling).toHaveTextContent('1');
	});

	it('ends the game when bugs reach production, and offers another round', async () => {
		const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
		render(<BugSquash random={firstLine} />);

		await user.click(screen.getByRole('button', { name: 'Start' }));
		playFor(30_000);

		expect(screen.getByText('Game over. You squashed 0 bugs.')).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Play again' })).toBeInTheDocument();
	});

	it('remembers the best score between visits', async () => {
		window.localStorage.setItem('bugSquashBest', '12');
		const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
		render(<BugSquash random={firstLine} />);

		expect(screen.getByText('Best').nextSibling).toHaveTextContent('12');

		await user.click(screen.getByRole('button', { name: 'Start' }));

		expect(screen.getByText('Best').nextSibling).toHaveTextContent('12');
	});
});
