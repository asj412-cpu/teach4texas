import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'dist' || name === '.git') continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...walk(path));
    else if (/\.(astro|ts|js|mjs)$/.test(name)) out.push(path);
  }
  return out;
}

const srcFiles = walk(join(root, 'src'));
const srcText = srcFiles.map((f) => readFileSync(f, 'utf8')).join('\n');

const catalog = readFileSync(join(root, 'src/lib/tpt-catalog.ts'), 'utf8');
const resources = readFileSync(join(root, 'src/pages/resources.astro'), 'utf8');
const indexPage = readFileSync(join(root, 'src/pages/index.astro'), 'utf8');
const siteLinks = readFileSync(join(root, 'src/lib/site-links.ts'), 'utf8');

const failures = [];

if (srcText.includes('YOUR_GUMROAD_URL')) {
  failures.push('YOUR_GUMROAD_URL is still in src/');
}
if (/teacherspayteachers\.com\/store\/teach-4-texas/.test(srcText)) {
  failures.push('Katy store slug teach-4-texas is in src/');
}
if (/teacherspayteachers\.com\/store\/teach4texas[^-]/.test(srcText)) {
  failures.push('Old store slug teach4texas (no hyphen) is in src/');
}
if (!siteLinks.includes('https://www.teacherspayteachers.com/store/teach4-texas')) {
  failures.push('Spring store slug teach4-texas missing from site-links.ts');
}
if (!indexPage.includes('href="/resources"')) {
  failures.push('Homepage Explore Resources CTA is not pointing at /resources');
}
if (resources.includes('STAAR Boot Camp MEGA BUNDLE') || resources.includes('YOUR_GUMROAD')) {
  failures.push('Gumroad / boot-camp block is still on /resources');
}

const hrefs = [...catalog.matchAll(/href:\s*`?\$\{TPT\}\/([^`']+)`|href:\s*'(https:\/\/www\.teacherspayteachers\.com\/Product\/[^']+)'/g)]
  .map((m) => m[1] ? `https://www.teacherspayteachers.com/Product/${m[1]}` : m[2]);

const ids = [...catalog.matchAll(/id:\s*'(\d+)'/g)].map((m) => m[1]);
const uniqueHrefs = new Set(hrefs);
const uniqueIds = new Set(ids);

if (hrefs.length !== 57) failures.push(`Expected exactly 57 live TPT hrefs, found ${hrefs.length}`);
if (uniqueHrefs.size !== hrefs.length) failures.push('Duplicate TPT hrefs in catalog');
if (uniqueIds.size !== ids.length) failures.push('Duplicate TPT ids in catalog');
if (hrefs.some((h) => !h.includes('/Product/'))) failures.push('Catalog href is not a product URL');
if (hrefs.some((h) => h.includes('/store/'))) failures.push('Catalog href points at store root');

const requiredIds = [
  '17493794', // FREE Score Desk Companion
  '17493531', // ECR posters
  '17493627', // SCR checklists
  '18925477', // ECR Practice Grade 4 | STAAR ECR Prompts with Original Passages + Self-Scoring
  '18961118', // TExES 7-12 Secondary Cert 3-Exam Bundle | ELAR 331, Social Studies 232 & Sci 236
  '18961332', // TExES Mathematics 4-8 (115) Exam Prep & Practice Test Pack | Print + PPTX
  '18961136', // 5th Grade STAAR Math Escape Room Bundle | Fractions, Volume, Order of Ops & More
  '18961350', // High School Chemistry Texas TEKS Escape Room | Periodic Table, Bonding & Stoich
  '18961397', // 1st Grade TX Math Escape Room | Place Value, Add/Sub, Coins & Time (1.2-1.5,1.7)
  '17493690', // RACE posters
  '15602263', // TIA Portfolio Guide & Evidence Kit (LIVE; replaces unpublished 17493754)
  '17696158', // Texas Grade 3 Morning Work 4 Weeks TEKS Warmups Print + Easel
  '17812227', // Halloween Escape Room Grade 4 STAAR Math TEKS 4.4D 4.4E 4.5A
  '17850252', // Thanksgiving Escape Room Grade 4 STAAR Math TEKS 4.3E 4.4H 4.8C
  '18020793', // Christmas Math Escape Room | Grade 4 STAAR Review | Comparing Fractions & Area
  '18041613', // Holiday Escape Room Bundle Grade 4 STAAR Math (17812227 + 17850252 + 18020793)
  '18290327', // Long Vowel Teams Partner Games Grade 1 Edition (Lessons 84-88)
  '18290364', // Long Vowel Teams Partner Games Grade 2 Edition (Lessons 84-88)
  '18573905', // T-TESS Mid-Year Conference Prep | Evidence Tracker & Goal Progress Kit
  '17547396', // Hispanic Heritage Month Scavenger Hunt Grade 3 STAAR Math
  '17538014', // Crack the Code Math Mystery Grade 3 STAAR Math
  '17517520', // Labor Day Escape Room Grade 3 STAAR Math
  '17516930', // First Day of School Scavenger Hunt Grade 4 STAAR Math
  '17506345', // Back to School Grade 3 STAAR Math
  '17500215', // Number Vault G7
  '17468013', // Archive Vault
  '17468482', // Cycle Vault
  '17547135', // Brain Teasers Math Logic Lab Grade 3
  '17470369', // STAAR Math Game Show Grade 3 (Bonus Wager cover, LIVE 2026-10-19)
];
// Dead on TPT as of 2026-10-15 (404 or store-home redirect). Do not re-add without a LIVE check.
const deadIds = ['15601716', '15601750', '15601786', '15601876', '15601904', '15601975'];
for (const id of deadIds) {
  if (srcText.includes(id)) failures.push(`Dead TPT id ${id} is linked in src/`);
}
if (!/id: '17493794'[\s\S]*?price: 'FREE'/.test(catalog)) failures.push('17493794 must be listed as FREE');
for (const id of requiredIds) {
  if (!uniqueIds.has(id)) failures.push(`Missing required live SKU ${id}`);
}

if (failures.length) {
  console.error('TPT catalog checks failed:');
  for (const f of failures) console.error(' -', f);
  process.exit(1);
}

console.log(`TPT catalog OK: ${hrefs.length} unique product URLs, store slug teach4-texas, Gumroad placeholder gone.`);
