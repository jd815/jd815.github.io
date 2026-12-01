import { cv } from './cv';

describe('cv', () => {
	it('lists each skill only once', () => {
		const names = cv.skillGroups.flatMap((g) => g.skills.map((s) => s.name));
		expect(new Set(names).size).toBe(names.length);
	});

	it('links only to https or mailto addresses', () => {
		const urls = [...cv.links.map((l) => l.href), ...cv.projects.map((p) => p.url)];
		for (const url of urls) {
			expect(url).toMatch(/^(https:\/\/|mailto:)/);
		}
	});

	it('keeps the phone number and street addresses off the public site', () => {
		const text = JSON.stringify(cv);
		// Phone numbers, Czech house numbers (599/38) and UK postcodes.
		expect(text).not.toMatch(/\+\d{3}\s?\d{3}/);
		expect(text).not.toMatch(/\b\d+\/\d+\b/);
		expect(text).not.toMatch(/\b[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}\b/);
	});

	it('gives every role highlights, each with at least one tag', () => {
		for (const role of cv.roles) {
			expect(role.highlights.length).toBeGreaterThan(0);
			for (const h of role.highlights) {
				expect(h.tags.length).toBeGreaterThan(0);
			}
		}
	});
});
