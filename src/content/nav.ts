import type { SkillLevel } from './types';

export const NAV_ITEMS = [
	{ id: 'experience', label: 'Experience' },
	{ id: 'skills', label: 'Skills' },
	{ id: 'projects', label: 'Projects' },
	{ id: 'education', label: 'Education' },
	{ id: 'contact', label: 'Contact' },
] as const;

export const LEVEL_LABEL: Record<SkillLevel, string> = {
	daily: 'Daily use',
	working: 'Working knowledge',
	familiar: 'Familiar',
};
