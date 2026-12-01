import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

const getSavedTheme = (): Theme | null => {
	try {
		const saved = window.localStorage.getItem(STORAGE_KEY);

		return saved === 'light' || saved === 'dark' ? saved : null;
	} catch {
		return null;
	}
};

const getSystemTheme = (): Theme => (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

export const useTheme = () => {
	const [theme, setTheme] = useState<Theme>(() => getSavedTheme() ?? getSystemTheme());

	useEffect(() => {
		document.documentElement.dataset.theme = theme;
	}, [theme]);

	const toggleTheme = useCallback(() => {
		const nextTheme = theme === 'dark' ? 'light' : 'dark';

		setTheme(nextTheme);

		try {
			window.localStorage.setItem(STORAGE_KEY, nextTheme);
		} catch {
			// Storage can be unavailable (private mode). The choice still applies for this visit.
		}
	}, [theme]);

	return { theme, toggleTheme };
};
