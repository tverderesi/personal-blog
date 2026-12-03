import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('home page leads with engineering projects and keeps recent writing below', () => {
	const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
	const engineeringHeading = html.indexOf('id="engineering-projects"');
	const latestPosts = html.indexOf('Latest Blog Articles');
	assert.ok(engineeringHeading >= 0 && latestPosts > engineeringHeading);
	for (const repo of ['einstein', 'NowPlayingWidget', 'forestask', 'hiworldsocial']) {
		assert.ok(html.includes(`href="https://github.com/tverderesi/${repo}"`), `missing source link: ${repo}`);
	}
	assert.ok(html.includes('href="https://tverderesi.github.io/einstein/playground/"'));
	assert.ok(html.includes('href="https://forestask-vite.vercel.app/"'));
});
