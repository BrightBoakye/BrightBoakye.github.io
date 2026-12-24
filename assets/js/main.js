// Entry point. Hugo bundles this and everything it imports into one small file.
import { on } from './fx/env.js';
import basics from './fx/basics.js';
import boot from './fx/boot.js';
import typing from './fx/typing.js';
import background from './fx/background.js';
import hover from './fx/hover.js';
import reveal from './fx/reveal.js';
import hero from './fx/hero.js';
import palette from './fx/palette.js';
import easteregg from './fx/easteregg.js';

const run = (fn) => { try { fn(); } catch (e) { console.error(e); } }; // one broken effect never stops the rest

run(basics);
run(hero);
if (on('boot')) run(boot);
if (on('typing')) run(typing);
if (on('cursor')) run(background);
if (on('hover')) run(hover);
if (on('reveal')) run(reveal);
if (on('palette')) run(palette);
if (on('easteregg')) run(easteregg);
