import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const dist = resolve('dist');
const src = resolve('src');

mkdirSync(dist, { recursive: true });
copyFileSync(resolve(src, 'tokens.css'), resolve(dist, 'tokens.css'));
copyFileSync(resolve(src, 'themes.css'), resolve(dist, 'themes.css'));
copyFileSync(resolve(src, 'motion.css'), resolve(dist, 'motion.css'));
