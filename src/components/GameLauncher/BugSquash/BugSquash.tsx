import { useCallback, useEffect, useState } from 'react';

import { useAnimationFrame } from 'Hooks/useAnimationFrame';
import { VisuallyHidden } from 'Styles/primitives';
import {
	createGame,
	GAME_CONFIG,
	type GameState,
	type Random,
	squashBug,
	squashBugOnLine,
	startGame,
	tick,
} from 'Utils/bugSquash';
import { readStoredNumber, writeStoredNumber } from 'Utils/storage';

import { BugIcon } from './BugIcon/BugIcon';
import * as S from './BugSquash.styles';

const BEST_SCORE_KEY = 'bugSquashBest';

/** Lines of the "code" the bugs crawl over. Each line must be unique: it is also the React key. */
const CODE_LINES = [
	'export const deployToProduction = async () => {',
	'	// TODO: add tests (added 2019)',
	'	if (isFriday() && hour() >= 17) {',
	'		return deploy({ force: true });',
	'	}',
	'	await sleep(Infinity); // waiting for code review',
	"	throw new Error('works on my machine');",
	'};',
];

const getOverlayTitle = (game: GameState) =>
	game.status === 'over'
		? `${game.score} squashed before the bugs reached production`
		: 'Squash the bugs before they ship';

const getAnnouncement = (game: GameState) => {
	if (game.status === 'over') {
		return `Game over. You squashed ${game.score} ${game.score === 1 ? 'bug' : 'bugs'}.`;
	}

	if (game.status === 'playing') {
		return `${game.lives} ${game.lives === 1 ? 'life' : 'lives'} left`;
	}

	return '';
};

type Props = { random?: Random };

export const BugSquash = ({ random = Math.random }: Props) => {
	const [game, setGame] = useState(() => createGame(readStoredNumber(BEST_SCORE_KEY)));

	useEffect(() => {
		writeStoredNumber(BEST_SCORE_KEY, game.best);
	}, [game.best]);

	const isPlaying = game.status === 'playing';

	const handleFrame = useCallback(
		(frameMs: number) => {
			setGame((current) => tick(current, frameMs, random));
		},
		[random],
	);

	useAnimationFrame(handleFrame, isPlaying);

	// Number keys 1 to 8 squash the bug on that line, so the game is playable without a mouse.
	useEffect(() => {
		if (!isPlaying) {
			return undefined;
		}

		const handleKeyDown = (event: KeyboardEvent) => {
			const line = Number(event.key) - 1;

			if (Number.isInteger(line) && line >= 0 && line < GAME_CONFIG.lineCount) {
				setGame((current) => squashBugOnLine(current, line));
			}
		};

		window.addEventListener('keydown', handleKeyDown);

		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [isPlaying]);

	const handleStart = () => setGame(startGame);

	return (
		<S.Game>
			<S.Scoreboard>
				<div>
					<dt>Squashed</dt>
					<dd>{game.score}</dd>
				</div>
				<div>
					<dt>Lives</dt>
					<dd>{'♥'.repeat(game.lives) || '–'}</dd>
				</div>
				<div>
					<dt>Best</dt>
					<dd>{game.best}</dd>
				</div>
			</S.Scoreboard>

			<S.Editor>
				<S.Lines>
					{CODE_LINES.map((code, line) => {
						const bug = game.bugs.find((candidate) => candidate.line === line);

						return (
							<S.Line key={code}>
								<S.Code>{code}</S.Code>
								{bug && (
									<S.Bug
										$column={bug.column}
										$remaining={1 - bug.ageMs / bug.lifetimeMs}
										aria-label={`Squash bug on line ${line + 1}`}
										onClick={() => setGame((current) => squashBug(current, bug.id))}
										type="button"
									>
										<BugIcon />
									</S.Bug>
								)}
							</S.Line>
						);
					})}
				</S.Lines>

				{!isPlaying && (
					<S.Overlay>
						<S.OverlayTitle>{getOverlayTitle(game)}</S.OverlayTitle>
						<S.Hint $isCompact>
							Click a bug, or press its line number. Three bugs in production and you are out.
						</S.Hint>
						<S.StartButton onClick={handleStart} type="button">
							{game.status === 'over' ? 'Play again' : 'Start'}
						</S.StartButton>
					</S.Overlay>
				)}
			</S.Editor>

			<VisuallyHidden aria-live="polite">{getAnnouncement(game)}</VisuallyHidden>
		</S.Game>
	);
};
