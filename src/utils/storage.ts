// localStorage can throw (private mode, blocked storage); a game score is never worth crashing over.

export const readStoredNumber = (key: string) => {
	try {
		const value = Number(window.localStorage.getItem(key));

		return Number.isFinite(value) ? value : 0;
	} catch {
		return 0;
	}
};

export const writeStoredNumber = (key: string, value: number) => {
	try {
		window.localStorage.setItem(key, String(value));
	} catch {
		// Not remembered this time.
	}
};
