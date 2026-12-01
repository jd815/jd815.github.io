import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { GameLauncher } from './GameLauncher';

describe(GameLauncher.name, () => {
	it('opens the game in a dialog and closes it again', async () => {
		const user = userEvent.setup();
		render(<GameLauncher />);

		await user.click(screen.getByRole('button', { name: 'Bored? Squash some bugs' }));

		expect(await screen.findByRole('button', { name: 'Start' })).toBeInTheDocument();
		expect(screen.getByRole('dialog', { name: 'Bug Squash' })).toBeInTheDocument();

		await user.click(screen.getByRole('button', { name: 'Close game' }));

		expect(screen.queryByRole('button', { name: 'Start' })).not.toBeInTheDocument();
	});
});
