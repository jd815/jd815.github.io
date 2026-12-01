import { lazy, Suspense, useEffect, useRef, useState } from 'react';

import { Muted } from 'Styles/primitives';

import { BugIcon } from './BugSquash/BugIcon/BugIcon';
import * as S from './GameLauncher.styles';

// The game is only downloaded when someone opens it, so the CV itself stays light.
const BugSquash = lazy(async () => {
	const module = await import('./BugSquash/BugSquash');

	return { default: module.BugSquash };
});

export const GameLauncher = () => {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		if (isOpen) {
			dialogRef.current?.showModal();
		}
	}, [isOpen]);

	const handleOpen = () => setIsOpen(true);

	const handleClose = () => dialogRef.current?.close();

	// Fires for the close button and for Escape, so the game unmounts (and stops) either way.
	const handleDialogClose = () => setIsOpen(false);

	return (
		<>
			<S.LaunchButton aria-haspopup="dialog" onClick={handleOpen} type="button">
				<BugIcon />
				Bored? Squash some bugs
			</S.LaunchButton>

			<S.Dialog aria-labelledby="bug-squash-title" onClose={handleDialogClose} ref={dialogRef}>
				<S.DialogHeader>
					<h2 id="bug-squash-title">Bug Squash</h2>
					<S.CloseButton aria-label="Close game" onClick={handleClose} type="button">
						×
					</S.CloseButton>
				</S.DialogHeader>
				{isOpen && (
					<Suspense fallback={<Muted>Loading the game…</Muted>}>
						<BugSquash />
					</Suspense>
				)}
			</S.Dialog>
		</>
	);
};
