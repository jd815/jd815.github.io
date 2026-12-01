// Mirrors @pipedrive/prettier-config (a private package, so the values are copied here).
export default {
	printWidth: 120,
	tabWidth: 4,
	useTabs: true,
	semi: true,
	singleQuote: true,
	trailingComma: 'all',
	bracketSpacing: true,
	bracketSameLine: false,
	arrowParens: 'always',
	quoteProps: 'as-needed',
	overrides: [
		{
			files: '{*.json,*.y?(a)ml,*.md}',
			options: { tabWidth: 2, useTabs: false },
		},
	],
};
