export type SkillLevel = 'daily' | 'working' | 'familiar';

export type Skill = {
	name: string;
	level: SkillLevel;
};

export type SkillGroup = {
	title: string;
	skills: Skill[];
};

export type ExperienceItem = {
	title: string;
	summary: string;
	tags: string[];
};

export type Role = {
	title: string;
	company: string;
	start: string;
	end: string;
	highlights: ExperienceItem[];
};

export type SideRole = {
	title: string;
	organisation: string;
	period: string;
	summary: string;
};

export type Project = {
	name: string;
	description: string;
	stack: string[];
	url: string;
};

export type Education = {
	qualification: string;
	institution: string;
	period: string;
};

export type Link = {
	label: string;
	href: string;
};

export type Language = {
	name: string;
	level: string;
};

export type Cv = {
	name: string;
	headline: string;
	location: string;
	summary: string;
	links: Link[];
	roles: Role[];
	earlierExperience: SideRole[];
	skillGroups: SkillGroup[];
	projects: Project[];
	education: Education[];
	languages: Language[];
	interests: string[];
};
