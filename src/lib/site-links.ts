export const PLAY_URL = 'https://play.teach4texas.com/';

export const SCORE_DESK_URL = 'https://t4t-score-desk.grok.me';

// Teach4 Texas (Spring TX). Never use /store/teach-4-texas — that is a different Katy seller.
export const TPT_STORE_URL = 'https://www.teacherspayteachers.com/store/teach4-texas';

export type TptPack = { href: string; label: string };

export const TPT_PRODUCTS = {
  ecr: {
    href: 'https://www.teacherspayteachers.com/Product/STAAR-ECR-Rubric-Posters-Template-Extended-Constructed-Response-RLA-3-EOC-17493531',
    label: 'STAAR ECR rubric posters',
  },
  scr: {
    href: 'https://www.teacherspayteachers.com/Product/STAAR-SCR-Checklists-Short-Constructed-Response-2-pt-1-pt-RLA-3-EOC-17493627',
    label: 'STAAR SCR checklists',
  },
  race: {
    href: 'https://www.teacherspayteachers.com/Product/RACE-Constructed-Response-Posters-Daily-Practice-Grades-3-5-17493690',
    label: 'RACE constructed-response posters',
  },
  tia: {
    href: 'https://www.teacherspayteachers.com/Product/TIA-Portfolio-Guide-Texas-Teacher-Incentive-Allotment-Roadmap-2026-27-15602263',
    label: 'TIA Portfolio Guide',
  },
  freeCompanion: {
    href: 'https://www.teacherspayteachers.com/Product/FREE-Score-Desk-Companion-STAAR-Click-Score-One-Pager-17493794',
    label: 'Free Score Desk companion (Free download)',
  },
  morningWorkG3: {
    href: 'https://www.teacherspayteachers.com/Product/Texas-Grade-3-Morning-Work-4-Weeks-TEKS-Warmups-Print-17696158',
    label: 'Texas Grade 3 Morning Work — 4 Weeks TEKS Warmups',
  },
  morningWorkG4: {
    href: 'https://www.teacherspayteachers.com/Product/Texas-Grade-4-Morning-Work-4-Weeks-TEKS-Warmups-Print-Easel-17751292',
    label: 'Texas Grade 4 Morning Work — 4 Weeks TEKS Warmups',
  },
  hispanicHeritageG3: {
    href: 'https://www.teacherspayteachers.com/Product/Hispanic-Heritage-Scavenger-Hunt-Grade-3-STAAR-Math-TEKS-34A-34F-35E-17547396',
    label: 'Hispanic Heritage Scavenger Hunt | Grade 3 STAAR Math',
  },
  crackCodeMysteryG3: {
    href: 'https://www.teacherspayteachers.com/Product/Crack-the-Code-Math-Mystery-Grade-3-Multiplication-Division-TEKS-34E-34H-35B-17538014',
    label: 'Crack the Code Math Mystery Grade 3 STAAR Math',
  },
  laborDayG3: {
    href: 'https://www.teacherspayteachers.com/Product/Labor-Day-Math-Escape-Room-Grade-3-STAAR-Review-TEKS-34K-34G-35A-17517520',
    label: 'Labor Day Math Escape Room | Grade 3 STAAR Review',
  },
  firstDayG4: {
    href: 'https://www.teacherspayteachers.com/Product/First-Day-of-School-Scavenger-Hunt-Grade-4-STAAR-Math-TEKS-42B-44A-44H-17516930',
    label: 'First Day of School Scavenger Hunt Grade 4 STAAR Math',
  },
  backToSchoolG3: {
    href: 'https://www.teacherspayteachers.com/Product/Back-to-School-Escape-Room-Grade-3-Math-Place-Value-Rounding-TEKS-32A-32C-34A-17506345',
    label: 'Back to School Escape Room Grade 3 Math',
  },
  numberVaultG7: {
    href: 'https://www.teacherspayteachers.com/Product/Number-Vault-G7-STAAR-Math-Escape-Room-TEKS-73B-74A-74D-711A-17500215',
    label: 'Number Vault G7',
  },
  archiveVault: {
    href: 'https://www.teacherspayteachers.com/Product/Archive-Vault-English-I-STAAR-EOC-TEKS-E19C-E19D-E18A-Google-Slides-17468013',
    label: 'Archive Vault English I',
  },
  cycleVault: {
    href: 'https://www.teacherspayteachers.com/Product/Cycle-Vault-Biology-STAAR-EOC-Escape-Room-TEKS-B6A-B6C-B6B-Google-Slides-17468482',
    label: 'Cycle Vault Biology',
  },
  scienceVaultG8: {
    href: 'https://www.teacherspayteachers.com/Product/Science-Vault-Grade-8-STAAR-Escape-Room-TEKS-86E-87A-87B-Google-Slides-17467685',
    label: 'Science Vault Grade 8 STAAR Escape Room',
  },
  halloweenEscapeG4: {
    href: 'https://www.teacherspayteachers.com/Product/Halloween-Escape-Room-Grade-4-STAAR-Math-TEKS-44D-44E-45A-17812227',
    label: 'Halloween Escape Room Grade 4 STAAR Math',
  },
  thanksgivingEscapeG4: {
    href: 'https://www.teacherspayteachers.com/Product/Thanksgiving-Escape-Room-Grade-4-STAAR-Math-TEKS-43E-44H-48C-17850252',
    label: 'Thanksgiving Escape Room Grade 4 STAAR Math',
  },
  christmasEscapeG4: {
    href: 'https://www.teacherspayteachers.com/Product/Christmas-Winter-Break-Math-Escape-Room-Grade-4-STAAR-Fractions-Area-18020793',
    label: 'Christmas & Winter Break Math Escape Room | Grade 4 STAAR Fractions & Area',
  },
  holidayEscapeBundleG4: {
    href: 'https://www.teacherspayteachers.com/Product/Holiday-Escape-Room-Bundle-Grade-4-STAAR-Math-Halloween-Thanksgiving-Christmas-18041613',
    label: 'Holiday Escape Room Bundle Grade 4 STAAR Math',
  },
  mathGameShowG3: {
    href: 'https://www.teacherspayteachers.com/Product/STAAR-Math-Game-Show-Grade-3-TEKS-Review-Live-Classroom-No-Prep-17470369',
    label: 'STAAR Math Game Show Grade 3 TEKS Review',
  },
} as const satisfies Record<string, TptPack>;

export const SCORE_DESK_PACKS: TptPack[] = [
  TPT_PRODUCTS.ecr,
  TPT_PRODUCTS.scr,
  TPT_PRODUCTS.race,
  TPT_PRODUCTS.tia,
  TPT_PRODUCTS.freeCompanion,
];

const TIA_SLUGS = new Set([
  'tia-complete-guide',
  'ttess-observation-tips-tia',
  'tia-portfolio-evidence-guide',
  'staar-scores-tia-designation',
]);

export function tptPacksForSlug(slug: string): TptPack[] {
  if (slug === 'staar-rla-constructed-response') {
    return [TPT_PRODUCTS.ecr, TPT_PRODUCTS.race, TPT_PRODUCTS.freeCompanion];
  }
  if (TIA_SLUGS.has(slug)) {
    return [TPT_PRODUCTS.tia, TPT_PRODUCTS.freeCompanion];
  }
  if (slug === 'grade-3-teks-morning-work-warmups') {
    return [TPT_PRODUCTS.morningWorkG3];
  }
  if (slug === 'grade-8-science-vault-escape-room') {
    return [TPT_PRODUCTS.scienceVaultG8];
  }
  if (slug === 'grade-4-teks-morning-work-warmups') {
    return [TPT_PRODUCTS.morningWorkG4];
  }
  if (slug === 'halloween-grade-4-staar-math-escape-room') {
    return [TPT_PRODUCTS.halloweenEscapeG4];
  }
  if (slug === 'thanksgiving-grade-4-staar-math-escape-room') {
    return [TPT_PRODUCTS.thanksgivingEscapeG4];
  }
  if (slug === 'christmas-grade-4-staar-math-escape-room') {
    return [TPT_PRODUCTS.christmasEscapeG4];
  }
  if (slug === 'grade-4-holiday-staar-math-escape-room-bundle') {
    return [TPT_PRODUCTS.holidayEscapeBundleG4];
  }
  if (slug === 'staar-math-game-show-grade-3-teks-review') {
    return [TPT_PRODUCTS.mathGameShowG3];
  }
  return [];
}
