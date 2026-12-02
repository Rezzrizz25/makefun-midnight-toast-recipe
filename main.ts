// Midnight Honey-Chilli Butter Toast — one slice, four pantry staples, five minutes.
// The twist: honey's sweetness against chilli heat and flaky salt, on butter-soaked toast.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = `Midnight Honey-Chilli Butter Toast

Toast one thick slice of white bread until deep golden and crackling at the edges. While it is still hot, spread it generously with salted butter so it melts into every crumb. Drizzle with honey, enough to pool in the corners, then dust with a pinch of chilli flakes and a whisper of flaky sea salt. The first bite is buttery and sweet, then the chilli wakes you up, and the salt makes you reach for another. Eat it standing at the counter, still warm, in under five minutes — midnight never tasted this good.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), RECIPE, 'utf8');
