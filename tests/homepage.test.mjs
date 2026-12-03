import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('home page leads with engineering projects and keeps recent writing below', () => {
	const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
	const engineeringHeading = html.search(/<h1\b[^>]*>\s*Engineering projects\s*<\/h1>/i);
	const latestPosts = html.search(/>\s*Latest Blog Articles\s*</i);
	assert.ok(engineeringHeading >= 0, 'missing engineering projects heading');
	assert.ok(latestPosts > engineeringHeading, 'recent writing should follow the projects');
	for (const repo of ['einstein', 'NowPlayingWidget', 'forestask', 'hiworldsocial']) {
		assert.ok(html.includes(`https://github.com/tverderesi/${repo}`), `missing source link: ${repo}`);
	}
	assert.ok(html.includes('https://tverderesi.github.io/einstein/playground/'));
	assert.ok(html.includes('https://forestask-vite.vercel.app/'));
});
