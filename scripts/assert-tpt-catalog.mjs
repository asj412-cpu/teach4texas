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

if (hrefs.length !== 102) failures.push(`Expected exactly 102 live TPT hrefs, found ${hrefs.length}`);
if (uniqueHrefs.size !== hrefs.length) failures.push('Duplicate TPT hrefs in catalog');
if (uniqueIds.size !== ids.length) failures.push('Duplicate TPT ids in catalog');
if (hrefs.some((h) => !h.includes('/Product/'))) failures.push('Catalog href is not a product URL');
if (hrefs.some((h) => h.includes('/store/'))) failures.push('Catalog href points at store root');

const requiredIds = [
  '17493794', // FREE Score Desk Companion
  '17493531', // ECR posters
  '17493627', // SCR checklists
  '18925477', // ECR Practice Grade 4 | STAAR ECR Prompts with Original Passages + Self-Scoring
  '18939247', // ECR Practice Grade 3 | STAAR ECR Prompts, Examples & Template + Self-Scoring
  '18939302', // ECR Practice Grade 5 | STAAR ECR Prompts, Examples & Template + Self-Scoring
  '18939507', // Texas Bluebonnet 2026-27 Voting Kit | Reading Passport, Ballot & Tally (Gr 3-6)
  '18939657', // Groundhog Day Math Escape Room | 3rd & 4th Grade TEKS Print + Digital
  '18939913', // Valentine's Day Reading Comprehension Escape Room | 3rd & 4th Grade TEKS
  '18940440', // Grades 3–5 STAAR ECR Practice Prompts Bundle | Examples, Templates & Rubrics
  '18940564', // Presidents Day Reading Comprehension Escape Room | Grades 3–4 TEKS RLA
  '18940616', // Texas Independence Day & Texas Revolution Escape Room | 4th Grade TEKS 4.3
  '18940657', // Ruby Bridges Biography & Reading Comprehension Escape Room Grades 3-5 TEKS
  '18940721', // STAAR ECR & SCR Graphic Organizers, Sentence Stems & Templates | Grades 3–5
  '18941196', // February Escape Rooms Bundle | Groundhog, Valentine's, Ruby Bridges & Presidents
  '18941354', // TExES STR 293 Constructed-Response Practice + 4-Domain Review Kit | Study Aid
  '18941302', // FREE STAAR 2027 Countdown & Test Prep Pacing Calendar | Grades 3–5 RLA Math
  '18941152', // Editable Escape Room Template | Teacher-Builder Kit for Any Subject (PPTX)
  '18941247', // Texas Symbols, Landmarks & Flag Escape Room | Grades 3–4 TEKS Social Studies
  '18941903', // STAAR ECR Prompts Mega-Bundle | Grades 3-5 ECR & SCR Writing, Organizers, Stems
  '18941811', // Texas History Escape Room Bundle | Texas Independence Day & Texas Symbols G3–4
  '18941975', // STAAR Encouragement & Test Motivation Kit | Notes, Desk Tags, Certificates G3–5
  '18941933', // Valentine's Day Reading, Word Search & Bingo Party Pack | Grades 3–5 No Prep
  '18942016', // Presidents Day Math Escape Room & "If I Were President" Writing Pack G3–4 TEKS
  '18942402', // February Classroom Activities Mega-Bundle (6 Resources) | Grades 3–5
  '18942530', // Black History Month Bulletin Board, Word Search & Biography Project Kit | G3-5
  '18942486', // The Alamo & Sam Houston Texas Revolution Escape Room & Biography Pack | G4 TEKS
  '18942567', // George Washington & Abraham Lincoln Presidents Day Biography Escape Room G3–4
  '18942600', // STAAR Revising & Editing Checklists, Task Cards & Sentence Editing Escape G3-5
  '18944021', // MLK Day "I Have a Dream" Reading Comprehension Escape Room & Speech Analysis Kit
  '18943620', // T-TESS Evidence Binder, Domain 1-4 Artifact Trackers & Observation Lesson Plans
  '18943831', // FREE Editable Escape Room Printables Sampler & Lock-Box Clues G3-5 TEKS
  '18943944', // STAAR Revising, Editing & Grammar Escape Rooms + Checklists Bundle | Grades 3–5
  '18943278', // Texas History Ultimate Escape Room & Biography Bundle | Grades 3–4
  '18944701', // T-TESS Complete Evaluation & Appraisal Prep Bundle
  '18944935', // Grades 3–5 STAAR Math Number Vault Escape Rooms Bundle
  '18945127', // STAAR RLA Paired Passages & SCR Escape Room | Grades 3–5 TEKS
  '18945303', // St. Patrick's Day Reading Comprehension & Figurative Language Escape Room G3-4
  '18945454', // Spring Reading Comprehension & Poetry Escape Room | Grades 3–5 TEKS
  '18947913', // 5th Grade STAAR Science Escape Room | Current 2024–27 TEKS Print + Digital
  '18947442', // STAAR Math Fractions Escape Room | Grades 3–4 TEKS Equivalent & Compare
  '18946809', // Grades 3–5 STAAR Grammar & Editing Escape Rooms Complete 4-Pack Bundle
  '18945760', // Grades 3–5 Spring & STAAR RLA Reading Escape Rooms 3-Pack Bundle
  '18947725', // Spring Garden STAAR Math Escape Room | Grades 3–4 Area, Perimeter & Time
  '18948580', // 5th Grade STAAR Science Vocabulary & Review Task Cards | 2024–27 TEKS Digital
  '18948355', // Grades 3–4 Spring & STAAR Math Escape Rooms 3-Pack Bundle
  '18949276', // STAAR Revising & Editing Practice Passages & Task Cards | Grades 3-5
  '18948777', // Women's History Month Reading Escape Room | Grades 3–5 STAAR RLA Print + Digital
  '18948422', // TExES Core Subjects EC-6 (391) Study & Practice Kit | 5 Subtests Print + PPTX
  '19043592', // TExES Fine Arts EC-12 2-Exam Bundle | Art (178) & Music (177) Exam Prep Packs
  '19043647', // Middle School Texas STAAR Math Escape Room 3-Pack | Geometry, Data & Probability
  '19043775', // High School Forensic Science Escape Room | Texas TEKS 130.339 DNA & Evidence
  '19043837', // High School Anatomy & Physiology Escape Room | Texas TEKS 130.224 Body Systems
  '19043885', // TExES Health EC-12 (257) Exam Prep Pack | Study Guide, Practice Test & PPTX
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
