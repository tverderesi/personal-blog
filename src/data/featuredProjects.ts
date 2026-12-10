interface FeaturedProject {
  name: string;
  kind: string;
  description: string;
  repo: string;
  demo?: { href: string; label: string };
}

export const featuredProjects: FeaturedProject[] = [
	{
		name: 'Einstein',
		kind: 'Programming language experiment',
		description: 'What would it take to make Einstein summation notation Turing complete? This experiment answers that with a compiler, examples, and a browser playground.',
		repo: 'https://github.com/tverderesi/einstein',
		demo: { href: 'https://tverderesi.github.io/einstein/playground/', label: 'Open the playground' },
	},
	{
		name: 'NowPlayingWidget',
		kind: 'Native macOS',
		description: 'A small Swift and WidgetKit companion that surfaces the system-wide Now Playing state on macOS.',
		repo: 'https://github.com/tverderesi/NowPlayingWidget',
	},
	{
		name: 'Forestask',
		kind: 'Full-stack web app',
		description: 'Complete assignments to grow a forest, then arrange the trees you earn. The demo needs no account.',
		repo: 'https://github.com/tverderesi/forestask',
		demo: { href: 'https://forestask-vite.vercel.app/demo', label: 'Open the demo' },
	},
	{
		name: 'HiWorld Social',
		kind: 'Full-stack web app',
		description: 'A social app built with React, GraphQL, and MongoDB, with profiles, posts, likes, and comments.',
		repo: 'https://github.com/tverderesi/hiworldsocial',
	},
];
