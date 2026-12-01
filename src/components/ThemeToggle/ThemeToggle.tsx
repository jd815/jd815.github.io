import { useTheme } from 'Hooks/useTheme';

import * as S from './ThemeToggle.styles';

export const ThemeToggle = () => {
	const { theme, toggleTheme: handleThemeToggle } = useTheme();
	const nextTheme = theme === 'dark' ? 'light' : 'dark';

	return (
		<S.Button aria-label={`Switch to ${nextTheme} theme`} onClick={handleThemeToggle} type="button">
			{theme === 'dark' ? '☀' : '☾'}
		</S.Button>
	);
};
