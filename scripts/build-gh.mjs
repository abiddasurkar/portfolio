import { execSync } from 'node:child_process';

execSync('npx next build', {
  stdio: 'inherit',
  env: {
    ...process.env,
    GITHUB_PAGES: 'true',
    NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH || '/portfolio',
    NEXT_PUBLIC_SITE_URL:
      process.env.NEXT_PUBLIC_SITE_URL || 'https://abiddasurkar.github.io/portfolio',
  },
});

execSync('node scripts/normalize-rsc-segments.mjs', { stdio: 'inherit' });
