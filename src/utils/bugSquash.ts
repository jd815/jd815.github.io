/**
 * Bug Squash game rules, kept free of React so they can be tested on their own.
 * Bugs pop up on lines of code; squash them before their timer runs out or they "ship" and cost a life.
 * Every function returns a new state and never mutates the one it was given.
 */

export const GAME_CONFIG = {
	lineCount: 8,
	lives: 3,
	/** How long a bug waits before it ships, at the start and at full difficulty. */
	lifetimeMs: { end: 900, start: 2600 },
	/** Time between new bugs, at the start and at full difficulty. */
	spawnEveryMs: { end: 380, start: 1100 },
	/** Difficulty climbs from 0 to 1 over this much play time. */
	rampMs: 60_000,
	/** A long frame (a background tab, a slow device) counts as at most this much game time. */
	maxFrameMs: 100,
} as const;

export type Bug = {
	ageMs: number;
	/** Horizontal position on the line, 0 to 1. */
	column: number;
	id: number;
	lifetimeMs: number;
	line: number;
};

export type GameStatus = 'over' | 'playing' | 'ready';

export type GameState = {
	best: number;
	bugs: Bug[];
	elapsedMs: number;
	lives: number;
	nextBugId: number;
	nextSpawnInMs: number;
	score: number;
	status: GameStatus;
};

/** A number from 0 (inclusive) to 1 (exclusive), like Math.random. Injected so tests can control it. */
export type Random = () => number;

const lerp = (from: number, to: number, progress: number) => from + (to - from) * progress;

export const getDifficulty = (elapsedMs: number) => Math.min(elapsedMs / GAME_CONFIG.rampMs, 1);

export const getBugLifetimeMs = (elapsedMs: number) =>
	lerp(GAME_CONFIG.lifetimeMs.start, GAME_CONFIG.lifetimeMs.end, getDifficulty(elapsedMs));

export const getSpawnIntervalMs = (elapsedMs: number) =>
	lerp(GAME_CONFIG.spawnEveryMs.start, GAME_CONFIG.spawnEveryMs.end, getDifficulty(elapsedMs));

export const createGame = (best = 0): GameState => ({
	best,
	bugs: [],
	elapsedMs: 0,
	lives: GAME_CONFIG.lives,
	nextBugId: 1,
	nextSpawnInMs: GAME_CONFIG.spawnEveryMs.start,
	score: 0,
	status: 'ready',
});

export const startGame = (state: GameState): GameState => ({ ...createGame(state.best), status: 'playing' });

const spawnBug = (state: GameState, random: Random): GameState => {
	const takenLines = new Set(state.bugs.map((bug) => bug.line));
	const freeLines = Array.from({ length: GAME_CONFIG.lineCount }, (_, line) => line).filter(
		(line) => !takenLines.has(line),
	);
	const line = freeLines[Math.floor(random() * freeLines.length)];

	// Every line already has a bug; try again on the next interval.
	if (line === undefined) {
		return state;
	}

	const bug: Bug = {
		ageMs: 0,
		column: lerp(0.1, 0.85, random()),
		id: state.nextBugId,
		lifetimeMs: getBugLifetimeMs(state.elapsedMs),
		line,
	};

	return { ...state, bugs: [...state.bugs, bug], nextBugId: state.nextBugId + 1 };
};

/** Advances the game by one frame: ages bugs, ships the expired ones and spawns new ones on schedule. */
export const tick = (state: GameState, frameMs: number, random: Random): GameState => {
	if (state.status !== 'playing') {
		return state;
	}

	const deltaMs = Math.min(Math.max(frameMs, 0), GAME_CONFIG.maxFrameMs);
	const agedBugs = state.bugs.map((bug) => ({ ...bug, ageMs: bug.ageMs + deltaMs }));
	const shippedCount = agedBugs.filter((bug) => bug.ageMs >= bug.lifetimeMs).length;
	const lives = Math.max(state.lives - shippedCount, 0);

	let next: GameState = {
		...state,
		bugs: agedBugs.filter((bug) => bug.ageMs < bug.lifetimeMs),
		elapsedMs: state.elapsedMs + deltaMs,
		lives,
		nextSpawnInMs: state.nextSpawnInMs - deltaMs,
	};

	if (lives === 0) {
		return { ...next, bugs: [], status: 'over' };
	}

	if (next.nextSpawnInMs <= 0) {
		next = spawnBug(next, random);
		next = { ...next, nextSpawnInMs: next.nextSpawnInMs + getSpawnIntervalMs(next.elapsedMs) };
	}

	return next;
};

export const squashBug = (state: GameState, bugId: number): GameState => {
	if (state.status !== 'playing' || !state.bugs.some((bug) => bug.id === bugId)) {
		return state;
	}

	const score = state.score + 1;

	return {
		...state,
		best: Math.max(state.best, score),
		bugs: state.bugs.filter((bug) => bug.id !== bugId),
		score,
	};
};

/** Squashes whatever bug is on a line (used by the number-key shortcuts). */
export const squashBugOnLine = (state: GameState, line: number): GameState => {
	const bug = state.bugs.find((candidate) => candidate.line === line);

	return bug ? squashBug(state, bug.id) : state;
};
