import {
	createGame,
	GAME_CONFIG,
	type GameState,
	getBugLifetimeMs,
	getSpawnIntervalMs,
	squashBug,
	squashBugOnLine,
	startGame,
	tick,
} from './bugSquash';

const alwaysZero = () => 0;

/** Runs the game forward in frame-sized steps, like the browser would. */
const advance = (state: GameState, totalMs: number, random = alwaysZero) => {
	let next = state;
	for (let elapsed = 0; elapsed < totalMs; elapsed += 50) {
		next = tick(next, 50, random);
	}

	return next;
};

const firstSpawnMs = GAME_CONFIG.spawnEveryMs.start;

describe('bugSquash', () => {
	it('does nothing until the game is started', () => {
		const ready = createGame();

		expect(advance(ready, 5000)).toBe(ready);
	});

	it('starts a fresh round but keeps the best score', () => {
		const finished: GameState = { ...createGame(7), lives: 0, score: 4, status: 'over' };
		const restarted = startGame(finished);

		expect(restarted).toMatchObject({ best: 7, lives: GAME_CONFIG.lives, score: 0, status: 'playing' });
	});

	it('spawns the first bug once the spawn interval has passed', () => {
		const game = startGame(createGame());

		expect(advance(game, firstSpawnMs - 50).bugs).toHaveLength(0);
		expect(advance(game, firstSpawnMs).bugs).toHaveLength(1);
	});

	it('never puts two bugs on the same line', () => {
		// Squash nothing for a while: bugs pile up, but each line holds at most one.
		const game = advance(startGame(createGame()), 2000 * GAME_CONFIG.lineCount, () => 0.5);
		const lines = game.bugs.map((bug) => bug.line);

		expect(new Set(lines).size).toBe(lines.length);
	});

	it('scores a point and updates the best score when a bug is squashed', () => {
		const game = advance(startGame(createGame()), firstSpawnMs);
		const bug = game.bugs[0]!;
		const squashed = squashBug(game, bug.id);

		expect(squashed.bugs).toHaveLength(0);
		expect(squashed).toMatchObject({ best: 1, score: 1 });
	});

	it('ignores a bug that is already gone', () => {
		const game = startGame(createGame());

		expect(squashBug(game, 999)).toBe(game);
	});

	it('squashes the bug on a line for the keyboard shortcuts', () => {
		const game = advance(startGame(createGame()), firstSpawnMs);
		const bug = game.bugs[0]!;

		expect(squashBugOnLine(game, bug.line).score).toBe(1);
		expect(squashBugOnLine(game, bug.line + 1)).toBe(game);
	});

	it('costs a life when a bug ships, and ends the game when the lives run out', () => {
		const game = advance(startGame(createGame()), firstSpawnMs);
		const afterOneShip = advance(game, GAME_CONFIG.lifetimeMs.start);

		expect(afterOneShip.lives).toBe(GAME_CONFIG.lives - 1);

		const finished = advance(game, 60_000);

		expect(finished).toMatchObject({ bugs: [], lives: 0, status: 'over' });
	});

	it('gets harder over time, then stops getting harder', () => {
		expect(getBugLifetimeMs(30_000)).toBeLessThan(getBugLifetimeMs(0));
		expect(getSpawnIntervalMs(30_000)).toBeLessThan(getSpawnIntervalMs(0));
		expect(getBugLifetimeMs(GAME_CONFIG.rampMs * 2)).toBe(GAME_CONFIG.lifetimeMs.end);
	});

	it('treats a very long frame as a short one, so a background tab does not lose the game', () => {
		const game = advance(startGame(createGame()), firstSpawnMs);
		const afterLongFrame = tick(game, 10_000, alwaysZero);

		expect(afterLongFrame.lives).toBe(GAME_CONFIG.lives);
		expect(afterLongFrame.elapsedMs - game.elapsedMs).toBe(GAME_CONFIG.maxFrameMs);
	});
});
