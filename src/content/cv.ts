import type { Cv } from './types';

export const cv: Cv = {
	name: 'Jakub Davison',
	headline: 'Software Engineer',
	location: 'Prague, Czechia',
	summary:
		'Backend-focused full-stack engineer with experience building core features for a global CRM platform. ' +
		'I work across the stack, from database changes and backend APIs to event-driven pipelines and React frontends, ' +
		'and I enjoy picking up new languages and tools. BSc in Computer Science, bilingual in English and Czech.',
	links: [
		{ label: 'GitHub', href: 'https://github.com/jd815' },
		{ label: 'Email', href: 'mailto:Jakub.Davison@gmail.com' },
	],
	roles: [
		{
			title: 'Software Engineer',
			company: 'Pipedrive',
			start: 'Apr 2024',
			end: 'Oct 2026',
			highlights: [
				{
					title: 'Email templates feature',
					summary:
						'Built a template management feature for a CRM email tool, covering the database changes, backend APIs, ' +
						'a settings page and an in-app template editor in React. Included labels, ordering, bulk actions and usage statistics.',
					tags: ['TypeScript', 'React', 'Node.js', 'MySQL'],
				},
				{
					title: 'Email-to-contact linking',
					summary:
						'Improved how emails copied to the CRM are matched to the right contact: automatic contact creation, ' +
						'retry and backoff handling and a domain blocklist. Replaced synchronous API calls with Kafka-based events.',
					tags: ['Kafka', 'Node.js', 'Event-driven'],
				},
				{
					title: 'Backend consolidation',
					summary:
						'Moved API endpoints from one service to another and updated the callers, deleting unused routes ' +
						'and legacy features along the way.',
					tags: ['REST', 'Migration', 'Refactoring'],
				},
				{
					title: 'Authentication and security',
					summary:
						'Worked on the OAuth connection lifecycle for Google and Microsoft accounts, including a re-authenticate ' +
						'notification with a deep link into the sync dialog, a company-level domain allow-list, and an initial SSRF guard.',
					tags: ['OAuth', 'Security'],
				},
				{
					title: 'Email sync reliability',
					summary:
						'Fixed sync problems across Gmail, Outlook, Exchange and IMAP and added monitoring alerts for slow syncing. ' +
						'Part of a team effort that cut connection-related support cases from about 15 a month to near zero in 2026; ' +
						'an A/B test of a new Gmail sign-in flow reduced sync errors by 25.8%.',
					tags: ['Gmail', 'Outlook', 'IMAP', 'Grafana'],
				},
				{
					title: 'Maintenance and support',
					summary:
						'Resolved 40+ production bugs, fixed security vulnerabilities and upgraded Node.js frameworks. ' +
						'Served in on-call and support-engineer helper roles, handling 100+ customer escalations that needed engineering intervention.',
					tags: ['On-call', 'Support', 'Fastify'],
				},
				{
					title: 'AI-assisted development',
					summary:
						'Use AI coding agents (Claude Code, parallel sub-agents) to scope, build and review features, ' +
						'and set up AI-assisted investigation for production alerts.',
					tags: ['Claude Code', 'AI agents'],
				},
			],
		},
	],
	earlierExperience: [
		{
			title: 'Summer Intern',
			organisation: 'CETA (Centre for Economic and Market Analyses)',
			period: 'Aug 2022',
			summary: 'Contributed to data processing and internal research during an intensive summer placement.',
		},
		{
			title: 'Software Engineering Internships',
			organisation: 'Deloitte (Czechia) and CA Technologies (UK)',
			period: '2018 and 2019',
			summary:
				'Short immersive internships covering agile working, basic IT infrastructure and software engineering foundations.',
		},
	],
	skillGroups: [
		{
			title: 'Languages',
			skills: [
				{ name: 'TypeScript', level: 'daily' },
				{ name: 'JavaScript / Node.js', level: 'daily' },
				{ name: 'SQL', level: 'working' },
				{ name: 'Go', level: 'familiar' },
				{ name: 'PHP', level: 'familiar' },
				{ name: 'Python', level: 'familiar' },
				{ name: 'Java', level: 'familiar' },
				{ name: 'C / C++', level: 'familiar' },
			],
		},
		{
			title: 'Backend and data',
			skills: [
				{ name: 'Fastify', level: 'daily' },
				{ name: 'Kafka', level: 'working' },
				{ name: 'REST / OpenAPI', level: 'daily' },
				{ name: 'MySQL', level: 'working' },
				{ name: 'CouchDB', level: 'working' },
				{ name: 'SQLite', level: 'working' },
			],
		},
		{
			title: 'Frontend and testing',
			skills: [
				{ name: 'React', level: 'working' },
				{ name: 'Jest', level: 'working' },
				{ name: 'Cypress', level: 'working' },
			],
		},
		{
			title: 'Tools',
			skills: [
				{ name: 'Git', level: 'daily' },
				{ name: 'Grafana', level: 'working' },
				{ name: 'Claude Code', level: 'working' },
			],
		},
	],
	projects: [
		{
			name: 'Budget Tracker',
			description:
				'A hobby app to see where my money goes. Imports Czech bank CSV exports into a TypeScript and React app backed by a JSON-file database.',
			stack: ['TypeScript', 'React'],
			url: 'https://github.com/jd815/budget-tracker',
		},
		{
			name: 'Music Recognizer',
			description:
				'University coursework. Stores songs in a database and returns the audio file by name, plus a Shazam-style lookup from a short clip through an API.',
			stack: ['Go', 'REST'],
			url: 'https://github.com/jd815/ECM3408-music-recognizer-app',
		},
		{
			name: 'Social Network Viewer',
			description:
				'An app that lets you view your data from four social networks (Facebook, Instagram, Snapchat and TikTok) in one place.',
			stack: ['Python'],
			url: 'https://github.com/jd815/-Social_network_app',
		},
		{
			name: 'Text Compression',
			description: 'A lossless algorithm that compresses any text and restores it exactly.',
			stack: ['Python', 'Algorithms'],
			url: 'https://github.com/jd815/ECM1414-text-compression-algorithm',
		},
	],
	education: [
		{
			qualification: 'BSc in Computer Science',
			institution: 'The University of Exeter, United Kingdom',
			period: '2020 to 2023',
		},
		{
			qualification: 'International Baccalaureate Diploma',
			institution: 'The English College in Prague, Czechia',
			period: '2014 to 2020',
		},
	],
	languages: [
		{ name: 'English', level: 'C2, bilingual' },
		{ name: 'Czech', level: 'C2, bilingual' },
	],
	interests: [
		"Duke of Edinburgh's Award (Bronze, Silver and Gold)",
		'School House Sports Captain and University Basketball Society intramural director',
		'Model UN debating, classical guitar (11 years) and chess',
	],
};
