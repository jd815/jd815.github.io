// @ts-check
/**
 * Same rules as budget-tracker's React client, which mirrors the company's strict ESLint config
 * (a private package) with public plugins.
 */
import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import checkFile from 'eslint-plugin-check-file';
import { importX } from 'eslint-plugin-import-x';
import perfectionist from 'eslint-plugin-perfectionist';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import sonarjs from 'eslint-plugin-sonarjs';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** Import aliases (tsconfig `paths`), used instead of `../`. */
const ALIASES = ['Components', 'Content', 'Hooks', 'Styles', 'Test', 'Utils'];
const aliasPattern = `^(${ALIASES.join('|')})/`;

export default tseslint.config(
	{ ignores: ['dist', 'coverage', 'node_modules'] },

	js.configs.recommended,
	...tseslint.configs.recommendedTypeChecked,
	...tseslint.configs.stylisticTypeChecked,
	sonarjs.configs.recommended,
	{
		languageOptions: {
			globals: { ...globals.browser },
			parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
		},
		plugins: { 'check-file': checkFile, 'import-x': importX, perfectionist },
		rules: {
			// Code style
			curly: ['error', 'all'],
			'default-case': 'error',
			eqeqeq: ['error', 'smart'],
			'max-depth': ['error', 3],
			'max-params': ['error', 5],
			'no-console': 'warn',
			'no-restricted-syntax': [
				'error',
				{ message: 'Use a const object with `as const` instead of an enum.', selector: 'TSEnumDeclaration' },
			],
			'padding-line-between-statements': ['error', { blankLine: 'always', next: 'return', prev: '*' }],

			// TypeScript
			'@typescript-eslint/consistent-type-definitions': ['error', 'type'],
			'@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
			'@typescript-eslint/no-explicit-any': 'error',
			'@typescript-eslint/no-unnecessary-condition': 'error',
			'@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
			'@typescript-eslint/return-await': ['error', 'always'],

			// Modules: named exports only, imports sorted and grouped
			'import-x/first': 'error',
			'import-x/newline-after-import': 'error',
			'import-x/no-default-export': 'error',
			'import-x/no-duplicates': 'error',
			'perfectionist/sort-imports': ['error', { internalPattern: [aliasPattern], type: 'alphabetical' }],
			'perfectionist/sort-named-exports': ['error', { type: 'alphabetical' }],
			'perfectionist/sort-named-imports': ['error', { type: 'alphabetical' }],

			'sonarjs/todo-tag': 'warn',
		},
	},

	// React: PascalCase components, useX hooks, camelCase everything else; no barrel files, no `../`.
	{
		files: ['src/**/*.{ts,tsx}'],
		plugins: { react, 'react-hooks': reactHooks },
		settings: { react: { version: 'detect' } },
		rules: {
			...react.configs.flat.recommended.rules,
			...react.configs.flat['jsx-runtime'].rules,
			'check-file/filename-naming-convention': [
				'error',
				{
					'src/{content,hooks,styles,test,utils}/**/*.{ts,tsx}': 'CAMEL_CASE',
					'src/components/**/*.tsx': 'PASCAL_CASE',
				},
				{ ignoreMiddleExtensions: true },
			],
			'check-file/folder-naming-convention': ['error', { 'src/components/**/': 'PASCAL_CASE' }],
			'check-file/no-index': 'error',
			'no-restricted-imports': [
				'error',
				{
					patterns: [
						{ group: ['../*'], message: 'Use a path alias (Components/, Styles/, …) instead of ../.' },
					],
					paths: [
						{
							importNames: ['fireEvent'],
							message: "Use userEvent from '@testing-library/user-event'.",
							name: '@testing-library/react',
						},
					],
				},
			],
			'perfectionist/sort-jsx-props': ['error', { type: 'alphabetical' }],
			'react-hooks/exhaustive-deps': 'error',
			'react-hooks/rules-of-hooks': 'error',
			'react/boolean-prop-naming': ['error', { rule: '^(is|has|should|can)[A-Z]', validateNested: true }],
			'react/hook-use-state': 'error',
			'react/jsx-curly-brace-presence': ['error', 'never'],
			'react/jsx-handler-names': ['error', { checkInlineFunction: false, checkLocalVariables: true }],
			'react/no-unstable-nested-components': 'error',
			'react/prop-types': 'off',
		},
	},

	// Tests may lean on non-null assertions to keep expectations short.
	{
		files: ['**/*.test.{ts,tsx}', 'src/test/**/*.{ts,tsx}'],
		languageOptions: { globals: { ...globals.vitest } },
		rules: {
			'@typescript-eslint/no-non-null-assertion': 'off',
			'max-params': 'off',
		},
	},

	// Config files must default-export; plain JS isn't type-checked.
	{
		files: ['*.config.{ts,mjs}'],
		languageOptions: { globals: globals.node },
		rules: { 'import-x/no-default-export': 'off' },
	},
	{ files: ['**/*.mjs'], ...tseslint.configs.disableTypeChecked },

	prettier,

	// eslint-config-prettier switches `curly` off; it is compatible with Prettier when set to 'all', so turn it back on.
	{ rules: { curly: ['error', 'all'] } },
);
