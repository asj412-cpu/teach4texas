import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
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

if (hrefs.length !== 242) failures.push(`Expected exactly 242 live TPT hrefs, found ${hrefs.length}`);
if (uniqueHrefs.size !== hrefs.length) failures.push('Duplicate TPT hrefs in catalog');
if (uniqueIds.size !== ids.length) failures.push('Duplicate TPT ids in catalog');
if (hrefs.some((h) => !h.includes('/Product/'))) failures.push('Catalog href is not a product URL');
if (hrefs.some((h) => h.includes('/store/'))) failures.push('Catalog href points at store root');
const images = [...catalog.matchAll(/image:\s*'(\/images\/covers\/[^']+)'/g)].map((m) => m[1]);
for (const img of images) {
  if (!existsSync(join(root, 'public' + img))) failures.push(`Missing cover image ${img}`);
}
if (images.length !== ids.length) failures.push(`Expected a cover for every catalog id, found ${images.length} images for ${ids.length} ids`);
if (hrefs.some((h) => !h.startsWith('https://www.teacherspayteachers.com/Product/'))) failures.push('Catalog href is not a Teachers Pay Teachers product URL');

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
  '18950222', // 5th Grade STAAR Science Review Bundle | 2024–27 TEKS Escape Room + 32 Task Cards
  '18950373', // Grades 3–4 STAAR Math Multiplication & Division Word Problems Escape Room
  '18950652', // Earth Day Texas Ecosystems Reading & Science Escape Room | G3–5 Print + PPTX
  '18950812', // End of Year Summer Campout Math & Reading Escape Room | Grades 3-5 TEKS
  '18950469', // TExES PPR EC-12 (160) Quick-Reference Study & Practice Kit | Print + PPTX
  '18951927', // Spring & End of Year Escape Room Mega-Bundle | Grades 3–5 Math, RLA & Science
  '18952042', // Grades 3-4 STAAR Math Multi-Step Word Problems Escape Room (TEKS)
  '18951782', // Grades 4–5 STAAR Decimals & Personal Financial Literacy Escape Room
  '18952318', // STAAR Informational Text & Main Idea Escape Room | Grades 3–5 TEKS Print + PPTX
  '18951652', // TExES Certification Mega-Bundle: STR 293 + Core EC-6 391 + PPR 160 Study Kits
  '18952815', // Ultimate STAAR Math Escape Room Mega-Bundle (Grades 3–5, TEKS)
  '18952900', // STAAR Author\'s Purpose, Craft & Inference Escape Room | Grades 3–5 TEKS RLA
  '18953227', // STAAR Geometry, Area, Perimeter & Angles Escape Room | Grades 3-4 TEKS
  '18953354', // Grades 4–5 STAAR Data Analysis, Dot Plots & Stem-and-Leaf Escape Room (TEKS)
  '18953478', // 5th Grade STAAR Science Force, Motion, Energy & Circuits Escape Room | TEKS
  '18953689', // Ultimate STAAR RLA Escape Room & Review Mega-Bundle | Grades 3–5 TEKS
  '18954344', // 5th Grade STAAR Science Earth & Space Escape Room | Weather, Rocks & TEKS
  '18953925', // 5th Grade STAAR Science Food Webs, Ecosystems & Adaptations Escape Room | TEKS
  '18954543', // Grade 5 STAAR Coordinate Planes, Input-Output & Patterns Escape Room (TEKS)
  '18954433', // STAAR Context Clues, Greek & Latin Roots & Vocabulary Escape Room | Grades 3–5
  '18954954', // Complete 5th Grade STAAR Science Escape Room & Vocab Mega-Bundle | TEKS
  '18954991', // 5th Grade STAAR Science Matter, Mixtures & Solutions Escape Room | TEKS
  '18955136', // Grades 4–5 STAAR Measurement Conversions & Reference Chart Escape Room (TEKS)
  '18955223', // Grades 3–5 STAAR Fiction, Plot, Theme & Character Analysis Escape Room (TEKS)
  '18955264', // TExES ESL Supplemental (154) Complete Study Guide, Practice Exam & Review Kit
  '18956144', // 5th Grade STAAR All-Subjects Review Mega-Bundle | Math, RLA & Science (TEKS)
  '18956055', // Grades 3–5 STAAR Drama, Plays & Stage Directions Escape Room (TEKS)
  '18956105', // Grades 3–4 STAAR Place Value, Rounding & Comparing Numbers Escape Room (TEKS)
  '18955766', // 7th Grade Texas History: Texas Revolution, Republic & Statehood Escape (TEKS)
  '18956021', // TExES Special Education EC–12 (161) Complete Study Guide, Practice Exam & Kit
  '18956620', // 4th Grade STAAR All-Subjects Mega-Bundle | Math, RLA & Texas History (TEKS)
  '18956739', // 8th Grade STAAR U.S. History: American Revolution & Constitution Escape (TEKS)
  '18956794', // 8th Grade STAAR Science Escape Room: Newton\'s Laws, Tectonics, Chem & Space
  '18956827', // 7th Grade Texas History: Native Texans, Missions & Explorers Escape Room (TEKS)
  '18956562', // TExES Ultimate 5-Exam Certification Mega-Bundle | STR, EC-6, PPR, ESL & SPED
  '18957141', // 3rd Grade STAAR All-Subjects Review Mega-Bundle (Math & RLA, TEKS)
  '18957170', // 8th Grade STAAR U.S. History: Civil War & Reconstruction Escape Room (TEKS)
  '18957301', // Texas Algebra I STAAR EOC Escape Room: Linear, Quadratic & Exponential (TEKS)
  '18957340', // 8th Grade STAAR Math Escape Room: Slope, Linear, Pythagorean & Transformations
  '18957428', // 7th Grade Texas History: Cotton, Cattle, Railroads & Oil Boom Escape Room (TEKS)
  '18957728', // 7th Grade Texas History Complete Trilogy Escape Room Bundle TEKS
  '18957688', // 8th Grade STAAR US History Complete Escape Room Bundle Revolution-Reconstruction
  '18957772', // Texas Biology STAAR EOC Review Escape Room Cells DNA Genetics Ecology TEKS
  '18957894', // Texas US History Since 1877 STAAR EOC Escape Room Gilded Age WWII Civil Rights
  '18957842', // Texas English I & II STAAR EOC Escape Room Reading Revising Editing ECR TEKS
  '18958092', // Texas High School STAAR EOC Escape Room Mega-Bundle Algebra Bio English US Hist
  '18958050', // 8th Grade STAAR All-Subjects Escape Room Mega-Bundle Math Science US History
  '18958241', // 6th Grade STAAR Math Ratios Rates Proportions Percents Integers Escape Room TEKS
  '18958293', // 7th Grade STAAR Math Escape Room: Equations, Inequalities, Probability & Circles
  '18958270', // Middle School STAAR RLA Escape Room ECR Argumentative Text Evidence 6-8 TEKS
  '18958540', // Middle School STAAR Math Escape Room Bundle 6th 7th 8th Grade Review TEKS
  '18958787', // Middle School STAAR RLA Revising Editing Grammar Escape Room 6-8 TEKS
  '18958672', // 6th Grade Texas World Cultures & Geography Escape Room: Maps, Econ & Gov TEKS
  '18958716', // Grades 3-5 STAAR Test-Taking Strategies & Confidence Bootcamp Escape Room TEKS
  '18958693', // FREE Middle School & High School STAAR Escape Room Sampler (Grades 6–10, TEKS)
  '18959150', // Middle School STAAR RLA Reading Poetry Literary Analysis Escape Room 6-8 TEKS
  '18959173', // 4th Grade Texas History Escape Room: Regions, Native Texans, Missions & Alamo
  '18959215', // Grades 3-5 STAAR Poetry, Figurative Language & Paired Passages Escape Room TEKS
  '18959367', // 6th & 7th Grade Texas Science Escape Room Cells Body Systems Energy Earth TEKS
  '18959235', // TExES Core Subjects 4-8 (211) Exam Prep & Practice Test Pack | Print + PPTX
  '18959553', // Middle School STAAR RLA Escape Room Complete Bundle Grades 6-8 TEKS 3-Pack
  '18959581', // Middle School Texas Science Escape Room Bundle Grades 6-8 STAAR TEKS 2-Pack
  '18959840', // 3rd Grade STAAR Elapsed Time, Perimeter & Area Escape Room TEKS 3.6-3.7
  '18959860', // 5th Grade STAAR Fractions Operations Escape Room Add Subtract Multiply Divide
  '18959685', // TExES Mathematics 7-12 (235) Exam Prep & Practice Test Pack | Print + PPTX
  '18960294', // Middle School Texas Math Financial Literacy & Percents Escape Room TEKS 6-8
  '18960345', // 5th Grade STAAR Volume, Perimeter & Area Escape Room TEKS 5.4H & 5.6
  '18960379', // Grades 3-5 STAAR Revising & Transitions Escape Room TEKS 3.11C 4.11C 5.11C
  '18960093', // TExES ELAR 7-12 (331) Exam Prep, Practice Test & CR Pack | Print + PPTX
  '18960182', // TExES Grades 4-12 Teacher Cert 3-Exam Bundle | Core 211, Math 235 & PPR 160
  '18960826', // High School Geometry Texas TEKS Escape Room Triangles Circles Trig G.5-G.12
  '18960803', // 2nd Grade Texas TEKS Math Escape Room Place Value Regrouping Money Time 2.2-2.9
  '18960673', // 5th Grade STAAR Order of Operations & Equations Escape Room TEKS 5.4B 5.4E 5.4F
  '18960744', // TExES Social Studies 7-12 (232) Exam Prep & Practice Test Pack | Print + PPTX
  '18960976', // TExES Science 7-12 (236) Exam Prep, Practice Test & Review Deck | Print + PPTX
  '18961136', // 5th Grade STAAR Math Escape Room Bundle | Fractions, Volume, Order of Ops & More
  '18961350', // High School Chemistry Texas TEKS Escape Room | Periodic Table, Bonding & Stoich
  '18961397', // 1st Grade TX Math Escape Room | Place Value, Add/Sub, Coins & Time (1.2-1.5,1.7)
  '18961118', // TExES 7-12 Secondary Cert 3-Exam Bundle | ELAR 331, Social Studies 232 & Sci 236
  '18961332', // TExES Mathematics 4-8 (115) Exam Prep & Practice Test Pack | Print + PPTX
  '18961535', // High School Texas TEKS STEM Escape Room Bundle | Algebra, Geom, Bio, Chem
  '18961567', // Grades 3-5 STAAR RLA Escape Room 3-Pack Bundle | Poetry, Revising, Test Prep
  '18961641', // High School Algebra II Texas TEKS Escape Room | Quadratics, Logs, Rationals
  '19031886', // Kindergarten Texas TEKS Math Escape Room | Counting, Comparing, Shapes & Add/Sub
  '18961653', // TExES Science 4-8 (116) Exam Prep & Practice Test Pack | Print + PPTX
  '19032126', // K-2 Texas TEKS Math Escape Room 3-Pack Bundle | Kindergarten, 1st & 2nd Grade
  '19032344', // 4th Grade Texas TEKS Science Escape Room | Matter, Energy, Earth & Life
  '19032605', // High School U.S. Government Texas TEKS Escape Room | Constitution & Civics
  '19032173', // TExES Grades 4-8 Certification 3-Exam Bundle | Core 211, Math 115, Science 116
  '19032259', // TExES ELAR 4-8 (217) Exam Prep & Practice Test Pack | Print + PPTX
  '19032831', // High School Texas TEKS Math Escape Room 3-Pack Bundle | Algebra I, Geom & Alg II
  '19032976', // High School Economics Texas TEKS Escape Room | Free Enterprise & Markets
  '19033020', // 3rd Grade Texas TEKS Science Escape Room | Matter, Force, Earth & Ecosystems
  '19032911', // TExES ELAR & Literacy 3-Exam Bundle | STR 293, ELAR 4-8 (217) & ELAR 7-12 (331)
  '19033298', // TExES Social Studies 4-8 (118) Exam Prep & Practice Test Pack | Print + PPTX
  '19033582', // High School Texas Social Studies Escape Room 3-Pack | US History, Gov & Econ
  '19033642', // Grades 3-5 Texas TEKS Science Escape Room 3-Pack Bundle | Print + Digital
  '19033698', // 2nd Grade Texas TEKS Reading RLA Escape Room | Phonics, Comprehension & Grammar
  '19033533', // TExES Social Studies 4-12 Cert 2-Exam Bundle | Exams 118 & 232 Print + PPTX
  '19033752', // TExES Principal as Instructional Leader (268) Exam Prep & CR Pack | Print+PPTX
  '19041408', // 2nd Grade Texas TEKS Math & Reading RLA Escape Room 2-Pack Bundle
  '19041541', // 1st Grade Texas TEKS Reading RLA Escape Room | Phonics, Decoding & Grammar
  '19041594', // High School Texas World History Escape Room | TEKS 113.42 Review Game
  '19041460', // TExES Grades 4-8 All-Subjects 4-Exam Mega Bundle | 115, 116, 217 & 118
  '19041666', // TExES School Counselor EC-12 (252) Exam Prep & CR Pack | Print+PPTX
  '19041888', // 1st Grade Texas TEKS Math & Reading RLA Escape Room 2-Pack Bundle
  '19041968', // Kindergarten Texas TEKS Reading RLA Escape Room | Letter Sounds & Rhyming
  '19042053', // High School Texas World Geography Escape Room | TEKS 113.43 Review Game
  '19042014', // TExES Principal 268 & School Counselor 252 2-Exam Bundle | Print+PPTX
  '19042105', // TExES Physical Education EC-12 (258) Exam Prep & CR Pack | Print+PPTX
  '19042260', // Kindergarten Texas TEKS Math & Reading RLA Escape Room 2-Pack Bundle
  '19042294', // K-2 Texas TEKS Reading RLA Escape Room 3-Pack Bundle | K, 1st & 2nd Grade
  '19042344', // High School Texas Physics Escape Room | TEKS 112.45 Motion, Energy & Circuits
  '19042386', // 7th Grade Texas STAAR Math Escape Room | Probability, Box Plots & Data TEKS
  '19042498', // TExES Educational Diagnostician EC-12 (253) Exam Prep & CR Pack | Print+PPTX
  '19042732', // High School Texas World History & World Geography Escape Room 2-Pack Bundle
  '19042791', // K-2 Texas TEKS Math & Reading RLA Escape Room 6-Pack Mega Bundle | K, 1st & 2nd
  '19042880', // High School Texas IPC Escape Room | TEKS 112.44 Physics & Chemistry Review
  '19042832', // 8th Grade Texas STAAR Math Escape Room | Volume, Surface Area & Scatterplots
  '19042914', // TExES Art EC-12 (178) Exam Prep Pack | Study Guide, Practice Test & PPTX
  '19043176', // High School Texas Social Studies Escape Room 5-Pack Mega Bundle | TEKS 9th-12th
  '19043216', // High School Texas Environmental Systems Escape Room | TEKS 112.50 Review
  '19043280', // High School Texas Science Escape Room 4-Pack Bundle | Bio, Chem, Physics & IPC
  '19043401', // 6th Grade Texas STAAR Math Escape Room | Geometry, Area, Data & Financial Lit
  '19043363', // TExES Music EC-12 (177) Exam Prep Pack | Study Guide, Practice Test & PPTX
  '19043592', // TExES Fine Arts EC-12 2-Exam Bundle | Art (178) & Music (177) Exam Prep Packs
  '19043647', // Middle School Texas STAAR Math Escape Room 3-Pack | Geometry, Data & Probability
  '19043775', // High School Forensic Science Escape Room | Texas TEKS 130.339 DNA & Evidence
  '19043837', // High School Anatomy & Physiology Escape Room | Texas TEKS 130.224 Body Systems
  '19043885', // TExES Health EC-12 (257) Exam Prep Pack | Study Guide, Practice Test & PPTX
  '19057104', // HS Texas Applied Science Escape Room 3-Pack | Anatomy, Forensics & Env Systems
  '19057153', // 100th Day of School Texas Math Escape Room | 2nd & 3rd Grade TEKS Review
  '19057252', // Valentine\'s Day Texas STAAR Math Escape Room | 3rd-5th Grade TEKS Fractions
  '19057060', // TExES Health & PE EC-12 2-Exam Bundle | Health (257) & PE (258) Exam Prep Packs
  '19057193', // TExES Theatre EC-12 (180) Exam Prep Pack | Study Guide, Practice Test & PPTX
  '19057508', // Texas Winter Math Escape Room 3-Pack | 100th Day, Groundhog & Valentine\'s
  '19057606', // 100th Day of School Texas Reading Escape Room | 2nd & 3rd Grade RLA TEKS
  '19057747', // Pi Day Texas Math Escape Room | 6th & 7th Grade TEKS Circles & Pi Review
  '19057410', // TExES Fine Arts EC-12 3-Exam Bundle | Art (178), Music (177) & Theatre (180)
  '19057541', // TExES School Librarian EC-12 (150) Exam Prep Pack | Study Guide, Test & PPTX
  '19058036', // 100th Day of School Texas Math & Reading Escape Room 2-Pack | Grades 2–3
  '19058174', // St. Patrick\'s Day Texas Math Escape Room | 3rd–5th Grade STAAR TEKS
  '19058225', // Read Across Texas Reading Escape Room | 2nd–4th Grade March RLA TEKS
  '19058101', // TExES Student Services & Leadership 4-Exam Bundle | 268, 252, 253 & 150
  '19058300', // TExES Gifted & Talented Supplemental (162) Exam Prep Pack | Study & PPTX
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
if (!/id: '17547396'[\s\S]*?paused:\s*true/.test(catalog)) failures.push('Paused product 17547396 must remain paused');

if (failures.length) {
  console.error('TPT catalog checks failed:');
  for (const f of failures) console.error(' -', f);
  process.exit(1);
}

console.log(`TPT catalog OK: ${hrefs.length} unique product URLs, store slug teach4-texas, Gumroad placeholder gone.`);
