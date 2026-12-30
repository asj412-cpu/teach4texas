import { SCORE_DESK_URL, TPT_STORE_URL } from './site-links';

export type TptCategory = 'free' | 'score-desk' | 'vault' | 'classroom';

export type TptListing = {
  id: string;
  href: string;
  title: string;
  description: string;
  /** Listed TPT price, e.g. "FREE" or "$4.99". */
  price: string;
  /** Listed original price when TPT shows a sale strikethrough. */
  originalPrice?: string;
  category: TptCategory;
  /** Real product preview screenshot (site path), when we have one. Never a mockup. */
  image?: string;
  /** Cover image aspect ratio: '4:5' (800x1000, default) or '1:1' (800x800, square TPT covers). */
  coverAspect?: '4:5' | '1:1';
  featured?: boolean;
  /** Live Pinterest pin URL for this listing; Pin It links here instead of the create-pin button. */
  pin?: string;
  /**
   * Paused/hidden on TPT (product URL redirects to the store). The entry stays in the
   * catalog so it can be relisted by removing this flag; cards, featured slots and
   * Pin It links for it are not rendered while it is set.
   */
  paused?: boolean;
};

const TPT = 'https://www.teacherspayteachers.com/Product';

/**
 * Live Teach4 Texas (Spring) listings verified 200 from the store
 * https://www.teacherspayteachers.com/store/teach4-texas.
 * Prices are the listed TPT prices (no sitewide promo-code markdown).
 */
export const TPT_LISTINGS: TptListing[] = [
  // Seasonal feature (2026-11-01 switch): Christmas G4 + Holiday bundle lead the homepage featured CTA.
  {
    id: '18020793',
    href: `${TPT}/Christmas-Winter-Break-Math-Escape-Room-Grade-4-STAAR-Fractions-Area-18020793`,
    image: '/images/covers/tpt-18020793-cover-b0c15c07.jpg',
    pin: 'https://www.pinterest.com/pin/1147503180094957291/',
    title: 'Christmas & Winter Break Math Escape Room | Grade 4 STAAR Fractions & Area',
    description:
      'Grade 4 STAAR math Christmas escape room. 20 STAAR 2.0-style items for TEKS 4.3D, 4.5D, 4.9A (compare fractions with different numerators and denominators, perimeter and area of rectangles, frequency tables, dot plots, and stem-and-leaf plots). 4 workshop scenes + Gift Gate boss. Self-checking Cadet Corps Google Slides + printable missions. Not a scavenger hunt.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18041613',
    href: `${TPT}/Holiday-Escape-Room-Bundle-Grade-4-STAAR-Math-Halloween-Thanksgiving-Christmas-18041613`,
    image: '/images/covers/tpt-18041613-cover-a7d7e9b6.jpg',
    title: 'Holiday Escape Room Bundle Grade 4 STAAR Math | Halloween Thanksgiving Christmas',
    description:
      'Grade 4 STAAR math bundle of three escape rooms: Halloween (TEKS 4.4D, 4.4E, 4.5A), Thanksgiving (TEKS 4.3E, 4.4H, 4.8C), and Christmas (TEKS 4.3D, 4.5D, 4.9A). 20 STAAR 2.0-style items per room, 60 in all. Self-checking Cadet Corps Google Slides + printable missions. Bought one at a time the three rooms are $14.97.',
    price: '$11.99',
    originalPrice: '$14.97',
    category: 'vault',
    featured: true,
  },
  {
    id: '18941196',
    href: `${TPT}/February-Escape-Rooms-Bundle-Groundhog-Valentines-Ruby-Bridges-Presidents-18941196`,
    image: '/images/covers/tpt-18941196-cover-8080c32b.jpg',
    title: "February Escape Rooms Bundle | Groundhog, Valentine's, Ruby Bridges & Presidents",
    description:
      "Four February escape rooms in one bundle: Groundhog Day Math, Valentine's Day Reading, Ruby Bridges Biography, and Presidents Day Reading. Each escape room has 4 stations and 16 challenges. Bundle total: 68 printable PDF pages and 143 editable slides. Run any escape room on paper with the printable student pages, or project the editable PowerPoint deck. Bought one at a time the four rooms are $19.96.",
    price: '$14.99',
    originalPrice: '$19.96',
    category: 'vault',
    featured: true,
  },
  {
    id: '18939657',
    href: `${TPT}/Groundhog-Day-Math-Escape-Room-3rd-4th-Grade-TEKS-Print-Digital-18939657`,
    image: '/images/covers/tpt-18939657-cover-369d4b38.jpg',
    title: 'Groundhog Day Math Escape Room | 3rd & 4th Grade TEKS Print + Digital',
    description:
      'Grades 3–4 TEKS math escape room for Groundhog Day. 16 original math challenges across 4 stations: multi-digit operations, fractions, measurement and time, and data and graphs. Run it as print stations with the 2-page student recording sheet and 16 mission cards, or digitally with the 31-slide editable PPTX deck. 5-page teacher guide with answer key.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18939913',
    href: `${TPT}/Valentines-Day-Reading-Comprehension-Escape-Room-3rd-4th-Grade-TEKS-18939913`,
    image: '/images/covers/tpt-18939913-cover-77ac3b12.jpg',
    title: "Valentine's Day Reading Comprehension Escape Room | 3rd & 4th Grade TEKS",
    description:
      "Grades 3–4 TEKS RLA reading comprehension escape room for Valentine's Day: The Missing Friendship Festival Mailbox, a kid-safe classroom kindness mystery. Students visit 4 reading stations, read 4 original passages, and answer 16 text-evidence questions on vocabulary in context, inferencing, central idea, character interactions, and author's purpose. Print the 10-page student recording sheet and passages PDF, or use the 38-slide digital deck (.pptx). 7-page teacher guide with answer key.",
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18940564',
    href: `${TPT}/Presidents-Day-Reading-Comprehension-Escape-Room-Grades-34-TEKS-RLA-18940564`,
    image: '/images/covers/tpt-18940564-cover-837f5cf4.jpg',
    title: 'Presidents Day Reading Comprehension Escape Room | Grades 3–4 TEKS RLA',
    description:
      "Grades 3–4 TEKS RLA reading comprehension escape room for Presidents Day: The Locked Presidential History Vault, a non-partisan civic mystery. Students visit 4 historical stations, read 4 original informational passages, and answer 16 text-evidence questions on inferencing, vocabulary in context, central idea, author's purpose, and text structure. Print the 10-page student recording sheet and passages PDF, or use the 38-slide digital deck (.pptx). 8-page teacher guide with answer key.",
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18940657',
    href: `${TPT}/Ruby-Bridges-Biography-Reading-Comprehension-Escape-Room-Grades-35-TEKS-18940657`,
    image: '/images/covers/tpt-18940657-cover-e5afc454.jpg',
    title: 'Ruby Bridges Biography & Reading Comprehension Escape Room | Grades 3–5 TEKS',
    description:
      'Grades 3–5 Texas TEKS RLA Ruby Bridges biography reading comprehension escape room. 4 historical stations, 4 original biography passages, and 16 text-evidence questions unlock four 4-digit Lock Codes and the Final Master Archive Code. Vocabulary in context (TEKS 3.3B, 4.3B, 5.3B), inferencing and text evidence (3.6F, 4.6F, 5.6F, 3.7C, 4.7C, 5.7C), central idea and chronological structure (3.9D, 4.9D, 5.9D), and author\'s purpose (3.10A, 4.10A, 5.10A). 18 printable pages plus a 36-slide PowerPoint/Google Slides deck, with answer key.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18940616',
    href: `${TPT}/Texas-Independence-Day-Texas-Revolution-Escape-Room-4th-Grade-TEKS-43-18940616`,
    image: '/images/covers/tpt-18940616-cover-d4e42d02.jpg',
    title: 'Texas Independence Day & Texas Revolution Escape Room | 4th Grade TEKS 4.3',
    description:
      '4th Grade Texas History escape room for Texas Independence Day (March 2) and the Texas Revolution: The Sealed Lone Star Archive. Students travel through 4 historical stations (Gonzales & The Alamo, Washington-on-the-Brazos, San Jacinto Victory, and Republic of Texas & Statehood), read 4 original passages, and answer 16 text-evidence questions to crack 4 station locks and the Master Archive Code. TEKS 4.3(A)–(E) and 4.14(D). Print the 10-page student recording sheet, passages and certificate PDF, or use the 38-slide deck (.pptx). 6-page teacher guide with answer key.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18941247',
    href: `${TPT}/Texas-Symbols-Landmarks-Flag-Escape-Room-Grades-34-TEKS-Social-Studies-18941247`,
    image: '/images/covers/tpt-18941247-cover-4f0c62d5.jpg',
    title: 'Texas Symbols, Landmarks & Flag Escape Room | Grades 3–4 TEKS Social Studies',
    description:
      'Grades 3–4 Texas Social Studies escape room: The Locked Lone Star Museum Vault. Students travel through 4 stations (The Lone Star Flag & Pledge, Official Texas State Symbols, Iconic Texas Landmarks, and Texas Song, Six Flags & Celebrations), read 4 original passages, and answer 16 text-evidence questions. TEKS 3.14(C), 3.14(F), and 4.14(A)–(D). Print the 10-page student recording sheet, passages and certificate PDF, or use the 38-slide deck (.pptx). 6-page teacher guide with answer key.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18941152',
    href: `${TPT}/Editable-Escape-Room-Template-Teacher-Builder-Kit-for-Any-Subject-PPTX-18941152`,
    image: '/images/covers/tpt-18941152-cover-5cac3f34.jpg',
    title: 'Editable Escape Room Template | Teacher-Builder Kit for Any Subject (PPTX)',
    description:
      'Editable escape room template for any subject, designed for Grades 2–8. Build a custom 4- or 5-lock escape room in about 15 minutes. Includes a 4-page quick-start guide, a 24-slide editable 16:9 PowerPoint deck that imports into Google Slides, and a 10-page printable PDF with lock cards, a student recording sheet, and 4 cipher builders.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18941811',
    href: `${TPT}/Texas-History-Escape-Room-Bundle-Texas-Independence-Day-Texas-Symbols-G34-18941811`,
    image: '/images/covers/tpt-18941811-cover-ac8893c5.jpg',
    title: 'Texas History Escape Room Bundle | Texas Independence Day & Texas Symbols G3–4',
    description:
      'Both Texas history escape rooms in one bundle: the Texas Independence Day & Texas Revolution Escape Room and the Texas Symbols, Landmarks & Flag Escape Room. Each escape room has 4 stations and 16 text-evidence questions, and students crack 4 Lock Codes and a Final Master Code. Bundle total: 32 printable PDF pages and 76 painted slides. Run either escape room on paper with the printable student pages, or project the painted PowerPoint deck. Bought one at a time the two escape rooms are $9.98.',
    price: '$7.49',
    originalPrice: '$9.98',
    category: 'vault',
    featured: true,
  },
  {
    id: '18942016',
    href: `${TPT}/Presidents-Day-Math-Escape-Room-If-I-Were-President-Writing-Pack-G34-TEKS-18942016`,
    image: '/images/covers/tpt-18942016-cover-65cd9826.jpg',
    title: 'Presidents Day Math Escape Room & "If I Were President" Writing Pack G3–4 TEKS',
    description:
      'Grades 3–4 Presidents Day pack: students solve 16 TEKS-aligned math word problems across 4 historic stations to unlock The Presidential Math Vault, then move into a structured "If I Were President" opinion writing pack and bulletin board craftivity. Includes an 8-page teacher guide with worked answer key, writing rubric, and model essay, 11 pages of math escape room printables, a 9-page writing pack and craftivity, and a 28-slide digital escape room slideshow.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18941933',
    href: `${TPT}/Valentines-Day-Reading-Word-Search-Bingo-Party-Pack-Grades-35-No-Prep-18941933`,
    image: '/images/covers/tpt-18941933-cover-4cda785c.jpg',
    title: "Valentine's Day Reading, Word Search & Bingo Party Pack | Grades 3–5 No Prep",
    description:
      "No-prep Grades 3–5 Valentine's Day classroom party activity pack built around friendship, kindness, card-making history, and community. Includes 30 unique 5×5 bingo boards with 30 calling cards, a 34-slide bingo calling deck, 3 differentiated word searches with answer keys, and 4 original TEKS mini reading warm-ups with 16 multiple-choice questions and a text-evidence answer key, plus a 4-page teacher guide with a 60-minute party rotation plan. 51 PDF pages + 34 slides.",
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18942402',
    href: `${TPT}/February-Classroom-Activities-Mega-Bundle-6-Resources-Grades-35-18942402`,
    image: '/images/covers/tpt-18942402-cover-8cc63352.jpg',
    title: 'February Classroom Activities Mega-Bundle (6 Resources) | Grades 3–5',
    description:
      "Six Teach4 Texas February classroom resources for Grades 3–5 in one mega-bundle: the Groundhog Day Math Escape Room, the Valentine's Day Reading Comprehension Escape Room, the Valentine's Day Reading, Word Search & Bingo Party Pack, the Ruby Bridges Biography & Reading Comprehension Escape Room, the Presidents Day Reading Comprehension Escape Room, and the Presidents Day Math Escape Room & \"If I Were President\" Writing Pack. Every escape room works as print or as a digital, editable PowerPoint deck. Bought separately the six resources are $29.94.",
    price: '$19.99',
    originalPrice: '$29.94',
    category: 'vault',
    featured: true,
  },
  {
    id: '18942530',
    href: `${TPT}/Black-History-Month-Bulletin-Board-Word-Search-Biography-Project-Kit-G3-5-18942530`,
    image: '/images/covers/tpt-18942530-cover-56cd70ac.jpg',
    title: 'Black History Month Bulletin Board, Word Search & Biography Project Kit | G3-5',
    description:
      'No-prep Grades 3–5 Black History Month kit: a painted hallway bulletin board kit, four themed word searches with highlighted answer keys, twelve historically verified biography pennants, a TEKS research organizer and rubric, plus an editable 16-slide PowerPoint deck. 48 printable PDF pages + 16 editable slides.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18942486',
    href: `${TPT}/The-Alamo-Sam-Houston-Texas-Revolution-Escape-Room-Biography-Pack-G4-TEKS-18942486`,
    image: '/images/covers/tpt-18942486-cover-f26f1483.jpg',
    title: 'The Alamo & Sam Houston Texas Revolution Escape Room & Biography Pack | G4 TEKS',
    description:
      '4th grade Texas history escape room and biography pack (TEKS 4.3A–E): students act as Texas Historians unlocking The Lone Star History Vault through 4 historical stations, followed by a verified Sam Houston Biography & Primary-Source Pack. Includes a 6-page teacher guide and answer key, 10 pages of escape room printables, a 4-page biography pack, and a 36-slide PowerPoint deck. Run it as print gallery-walk stations or project the deck.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18942567',
    href: `${TPT}/George-Washington-Abraham-Lincoln-Presidents-Day-Biography-Escape-Room-G34-18942567`,
    image: '/images/covers/tpt-18942567-cover-80964f6d.jpg',
    title: 'George Washington & Abraham Lincoln Presidents Day Biography Escape Room G3–4',
    description:
      'No-prep Grades 3–4 Presidents Day biography escape room: students investigate 4 historical stations, including chronological biography timelines, a 6-quote verified primary-source cipher vault, and a side-by-side leadership comparison matrix, to crack 4 Station Lock Codes and unlock the Final Master Archive Code. Includes an 8-page teacher guide and answer key, 13 pages of student printables, and a 32-slide PowerPoint deck. No physical locks needed.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18943278',
    href: `${TPT}/Texas-History-Ultimate-Escape-Room-Biography-Bundle-Grades-34-18943278`,
    image: '/images/covers/tpt-18943278-cover-1c868b72.jpg',
    title: 'Texas History Ultimate Escape Room & Biography Bundle | Grades 3–4',
    description:
      'All 3 Texas history resources in one Ultimate Bundle: the Texas Independence Day & Texas Revolution Escape Room, the Texas Symbols, Landmarks & Flag Escape Room, and The Alamo & Sam Houston Texas Revolution Escape Room & Biography Pack. Each escape room has 4 stations where students read original passages and answer text-evidence questions. Bundle total: 52 printable PDF pages and 112 painted slides. Run each escape room on paper or project the painted PowerPoint deck. Bought separately the three resources are $14.97.',
    price: '$10.99',
    originalPrice: '$14.97',
    category: 'vault',
    featured: true,
  },
  {
    id: '18944021',
    href: `${TPT}/MLK-Day-I-Have-a-Dream-Reading-Comprehension-Escape-Room-Speech-Analysis-Kit-18944021`,
    image: '/images/covers/tpt-18944021-cover-e46e901c.jpg',
    title: 'MLK Day "I Have a Dream" Reading Comprehension Escape Room & Speech Analysis Kit',
    description:
      "No-prep Grades 3–5 MLK Day reading escape room and speech analysis kit: students step inside the Dream Archive and work through 4 illustrated stations to crack 4 Station Lock Codes and open the Final Master Archive Lock. Every passage is an original informational text, and no speech text is reprinted. Includes a 10-page teacher guide and answer key, 13 pages of student printables, and a 34-slide PowerPoint deck. 57 pages & slides.",
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18945303',
    href: `${TPT}/St-Patricks-Day-Reading-Comprehension-Figurative-Language-Escape-Room-G3-4-18945303`,
    image: '/images/covers/tpt-18945303-cover-24388fbe.jpg',
    title: "St. Patrick's Day Reading Comprehension & Figurative Language Escape Room G3-4",
    description:
      "No-prep Grades 3–4 St. Patrick's Day reading escape room: students step inside the Emerald Story Vault and solve 4 illustrated reading stations on Irish history and geography, an original clever cobbler folklore story, figurative language, and context-clues vocabulary to crack 4 Station Lock Codes and open the Final Master Emerald Vault Lock. All passages are original. Includes a 10-page teacher guide and answer key, 13 pages of student printables, and a 36-slide PowerPoint deck. 59 pages & slides.",
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18945454',
    href: `${TPT}/Spring-Reading-Comprehension-Poetry-Escape-Room-Grades-35-TEKS-18945454`,
    image: '/images/covers/tpt-18945454-cover-1b3fee6f.jpg',
    title: 'Spring Reading Comprehension & Poetry Escape Room | Grades 3–5 TEKS',
    description:
      'No-prep Grades 3–5 spring reading and poetry escape room: students step inside the Botanical Poetry Conservatory and work through 4 illustrated poetry stations on poem structure and rhyme scheme, figurative language and sound devices, speaker, mood and inference, and paired poetry comparison to crack 4 Station Lock Codes and open the Final Master Conservatory Lock. All 5 spring poems are original. Includes a 10-page teacher guide and answer key, 13 pages of student printables, and a 37-slide PowerPoint deck. 60 pages & slides.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18945760',
    href: `${TPT}/Grades-35-Spring-STAAR-RLA-Reading-Escape-Rooms-3-Pack-Bundle-18945760`,
    image: '/images/covers/tpt-18945760-cover-af2b84da.jpg',
    title: 'Grades 3–5 Spring & STAAR RLA Reading Escape Rooms 3-Pack Bundle',
    description:
      "Three spring reading escape rooms for Grades 3–5 in one bundle: the STAAR RLA Paired Passages & SCR Escape Room, the St. Patrick's Day Reading Comprehension & Figurative Language Escape Room (Grades 3–4), and the Spring Reading & Poetry Escape Room, for a March-to-April reading plan that ends with National Poetry Month. Each escape room has 4 illustrated stations and 16 STAAR-style questions, and answer keys are included. 181 pages & slides total. Bought separately the three escape rooms are $14.97.",
    price: '$10.99',
    originalPrice: '$14.97',
    category: 'vault',
    featured: true,
  },
  {
    id: '18947913',
    href: `${TPT}/5th-Grade-STAAR-Science-Escape-Room-Current-202427-TEKS-Print-Digital-18947913`,
    image: '/images/covers/tpt-18947913-cover-da032955.jpg',
    title: '5th Grade STAAR Science Escape Room | Current 2024–27 TEKS Print + Digital',
    description:
      'No-prep 5th grade STAAR science escape room: students become science detectives in the Lone Star Science Lab and work through 4 illustrated lab stations (Matter & Energy; Force, Motion & Energy; Earth & Space; Organisms & Environments) to crack 4 Station Lock Codes and open the Final Master Science Lab Lock. Aligned to the current 2024–27 Texas Science TEKS for Grade 5. Includes a 10-page teacher guide and answer key, 13 pages of student printables, and a 33-slide PowerPoint deck. 56 pages & slides.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18947442',
    href: `${TPT}/STAAR-Math-Fractions-Escape-Room-Grades-34-TEKS-Equivalent-Compare-18947442`,
    image: '/images/covers/tpt-18947442-cover-06e63b1a.jpg',
    title: 'STAAR Math Fractions Escape Room | Grades 3–4 TEKS Equivalent & Compare',
    description:
      'No-prep Grades 3–4 STAAR Math fractions escape room: students step inside the Cadet Corps Fraction Workshop and work through 4 illustrated stations on equivalent fractions, fractions on number lines, comparing fractions, and adding and subtracting fractions with equal denominators to crack 4 Station Lock Codes and open the Master Fraction Workshop Lock. Every fraction bar, area model, and number line is drawn to scale. Includes a 14-page teacher guide and answer key, 12 pages of student printables, and a 29-slide PowerPoint deck. 55 pages & slides.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18947725',
    href: `${TPT}/Spring-Garden-STAAR-Math-Escape-Room-Grades-34-Area-Perimeter-Time-18947725`,
    image: '/images/covers/tpt-18947725-cover-7ff58feb.jpg',
    title: 'Spring Garden STAAR Math Escape Room | Grades 3–4 Area, Perimeter & Time',
    description:
      'No-prep Grades 3–4 spring STAAR Math escape room: students explore 4 illustrated Spring Garden stations on garden bed area, fence and pathway perimeter, greenhouse elapsed time, and spring harvest data analysis to crack 4 Station Lock Codes and open the Final Master Vault. 16 original STAAR-style problems aligned to Texas Math TEKS, with mathematically exact diagrams. Includes a 10-page teacher guide and answer key, 13 pages of student printables, and a 29-slide PowerPoint deck. 52 pages & slides.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '18948355',
    href: `${TPT}/Grades-34-Spring-STAAR-Math-Escape-Rooms-3-Pack-Bundle-18948355`,
    image: '/images/covers/tpt-18948355-cover-12540c69.jpg',
    title: 'Grades 3–4 Spring & STAAR Math Escape Rooms 3-Pack Bundle',
    description:
      'Three Grades 3–4 math escape rooms in one bundle: the Groundhog Day Math Escape Room, the STAAR Math Fractions Escape Room, and the Spring Garden STAAR Math Escape Room, for a February-to-April math review covering operations, fractions, measurement, time, and data. Each escape room has 4 illustrated stations and 16 original math challenges, no physical locks or boxes are needed, and answer keys are included. 153 pages & slides total. Bought separately the three escape rooms are $14.97.',
    price: '$10.99',
    originalPrice: '$14.97',
    category: 'vault',
    featured: true,
  },
  {
    id: '18948777',
    href: `${TPT}/Womens-History-Month-Reading-Escape-Room-Grades-35-STAAR-RLA-Print-Digital-18948777`,
    image: '/images/covers/tpt-18948777-cover-5f991591.jpg',
    title: "Women's History Month Reading Escape Room | Grades 3–5 STAAR RLA Print + Digital",
    description:
      "No-prep Women's History Month reading comprehension escape room for Grades 3–5: student historians explore the Hall of Texas & American Trailblazers across 4 original, historically verified biographical stations on Barbara Jordan, Ellen Ochoa, Bessie Coleman, and Clara Barton. Students cite text evidence on 16 STAAR-style multiple-choice questions to crack 4 Station Lock Codes and unlock the Final Master Vault Code. Includes a 7-page teacher guide and answer key, 14 pages of student printables in color and ink-saver black and white, and a 36-slide PowerPoint deck. 57 pages & slides.",
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '19042260',
    href: `${TPT}/Kindergarten-Texas-TEKS-Math-Reading-RLA-Escape-Room-2-Pack-Bundle-19042260`,
    image: '/images/covers/tpt-19042260-cover-a74f7675.jpg',
    title: 'Kindergarten Texas TEKS Math & Reading RLA Escape Room 2-Pack Bundle',
    description:
      'Two complete Kindergarten Texas TEKS escape rooms for Math and Reading RLA in one bundle. Students work through 8 painted stations and missions and solve 32 original questions on counting, comparing, shapes, joining and separating, letter sounds, rhyming, decoding, and comprehension. Aligned to Kindergarten TEKS (19 TAC §111.2 and §110.2). Includes 124 pages & slides (64 printable PDF pages + 60 PowerPoint slides). Bought separately the two escape rooms are $9.98.',
    price: '$7.99',
    originalPrice: '$9.98',
    category: 'vault',
    coverAspect: '1:1',
    featured: true,
  },
  {
    id: '19042294',
    href: `${TPT}/K-2-Texas-TEKS-Reading-RLA-Escape-Room-3-Pack-Bundle-K-1st-2nd-Grade-19042294`,
    image: '/images/covers/tpt-19042294-cover-f868a591.jpg',
    title: 'K-2 Texas TEKS Reading RLA Escape Room 3-Pack Bundle | K, 1st & 2nd Grade',
    description:
      'Three complete Texas TEKS Reading RLA escape rooms for Kindergarten, 1st Grade, and 2nd Grade in one bundle. Students work through 12 missions and reading stations and solve 48 original questions on phonics, decoding, comprehension, and grammar. Aligned to K–2 ELAR TEKS (19 TAC §110.2, §110.3, and §110.4). Includes 186 pages & slides (96 printable PDF pages + 90 PowerPoint slides). Bought separately the three escape rooms are $14.97.',
    price: '$10.99',
    originalPrice: '$14.97',
    category: 'vault',
    coverAspect: '1:1',
    featured: true,
  },
  {
    id: '19042344',
    href: `${TPT}/High-School-Texas-Physics-Escape-Room-TEKS-11245-Motion-Energy-Circuits-19042344`,
    image: '/images/covers/tpt-19042344-cover-0d63dfd7.jpg',
    title: 'High School Texas Physics Escape Room | TEKS 112.45 Motion, Energy & Circuits',
    description:
      'High school Physics escape room for grades 9–12. In The Lone Star Physics Lab & Launchpad, students work through four missions on kinematics, Newton\'s laws and gravitation, work, energy, and momentum, and waves and electric circuits. They read telemetry logs, lab notes, graphs, and diagrams, answer 16 original multiple-choice questions, and complete a synthesis challenge. Aligned to Physics TEKS (19 TAC §112.45, adopted 2020). 62 pages & slides (32 printable PDF pages + 30 PowerPoint slides).',
    price: '$4.99',
    category: 'vault',
    coverAspect: '1:1',
    featured: true,
  },
  {
    id: '19042386',
    href: `${TPT}/7th-Grade-Texas-STAAR-Math-Escape-Room-Probability-Box-Plots-Data-TEKS-19042386`,
    image: '/images/covers/tpt-19042386-cover-617791fd.jpg',
    title: '7th Grade Texas STAAR Math Escape Room | Probability, Box Plots & Data TEKS',
    description:
      '7th Grade Texas STAAR Math escape room: in The Lone Star Data Observatory, students investigate four Texas field stations covering simple and complementary probability, compound probability and tree diagrams, comparative box plots and dot plots, and random samples and population inferences. They answer 16 original STAAR-style multiple-choice questions and complete a final data synthesis challenge. Aligned to Grade 7 Math TEKS (19 TAC §111.27). 62 pages & slides (32 printable PDF pages + 30 PowerPoint slides).',
    price: '$4.99',
    category: 'vault',
    coverAspect: '1:1',
    featured: true,
  },
  {
    id: '17493794',
    href: `${TPT}/FREE-Score-Desk-Companion-STAAR-Click-Score-One-Pager-17493794`,
    image: '/images/covers/tpt-17493794-cover-f3cd87d8.jpg',
    title: 'FREE Score Desk Companion | STAAR Click-Score One-Pager',
    // Free download on TPT, not for sale.
    description:
      'Free download: a one-pager for click-scoring a STAAR-style stack with Score Desk. No login, no student accounts, nothing is uploaded.',
    price: 'FREE',
    category: 'free',
    featured: true,
  },
  {
    id: '15593331',
    href: `${TPT}/TIA-Quick-Reference-Texas-Teacher-Incentive-Allotment-FREE-2026-27-Guide-15593331`,
    image: '/images/covers/tpt-15593331-cover-361575c3.jpg',
    title: 'TIA Quick Reference | Texas Teacher Incentive Allotment | FREE 2026-27 Guide',
    description:
      'Free 6-slide Google Slides guide: TIA designation levels, 2026-27 allotments, TEA standards, and a teacher-side year plan.',
    price: 'FREE',
    category: 'free',
  },
  {
    id: '18941302',
    href: `${TPT}/FREE-STAAR-2027-Countdown-Test-Prep-Pacing-Calendar-Grades-35-RLA-Math-18941302`,
    image: '/images/covers/tpt-18941302-cover-80c901c2.jpg',
    title: 'FREE STAAR 2027 Countdown & Test Prep Pacing Calendar | Grades 3–5 RLA Math',
    description:
      'Free STAAR 2027 countdown and test prep pacing calendar for Grades 3–5 Reading Language Arts and Math. Plan spring review week by week from January 4 to April 30, 2027, with the TEA Spring 2027 STAAR testing windows marked. Includes a 3-page teacher guide, 2-page countdown calendar, 2-page RLA and Math weekly pacing grid, 1-page student countdown chart, and a 12-slide editable deck.',
    price: 'FREE',
    category: 'free',
    featured: true,
  },
  {
    id: '18943831',
    href: `${TPT}/FREE-Editable-Escape-Room-Printables-Sampler-Lock-Box-Clues-G3-5-TEKS-18943831`,
    image: '/images/covers/tpt-18943831-cover-eeb97c4d.jpg',
    title: 'FREE Editable Escape Room Printables Sampler & Lock-Box Clues G3-5 TEKS',
    description:
      'Free download: a no-prep Grades 3–5 Classroom Lock-Box Mystery with 2 ready-to-play lock-box stations, one TEKS Math station (multi-step multiplication and perimeter) and one TEKS Reading & Editing station (original passage, inference, and capitalization editing), plus a mini master lock. Includes a 4-page teacher guide and answer key, 10 pages of sampler printables in color and ink-saver versions, and a 6-slide editable lock-card deck. No physical locks needed.',
    price: 'FREE',
    category: 'free',
    featured: true,
  },
  {
    id: '17493531',
    href: `${TPT}/STAAR-ECR-Rubric-Posters-Template-Extended-Constructed-Response-RLA-3-EOC-17493531`,
    image: '/images/covers/tpt-17493531-cover-db62d5bd.jpg',
    title: 'STAAR ECR Rubric Posters & Template | Extended Constructed Response | RLA 3-EOC',
    description:
      'Student rubric posters and empty recording sheets for Grades 3 through EOC RLA. Organization and Development 0–3, Conventions 0–2.',
    price: '$5.99',
    category: 'score-desk',
    featured: true,
  },
  {
    id: '17493627',
    href: `${TPT}/STAAR-SCR-Checklists-Short-Constructed-Response-2-pt-1-pt-RLA-3-EOC-17493627`,
    image: '/images/covers/tpt-17493627-cover-6a7b3a00.jpg',
    title: 'STAAR SCR Checklists | Short Constructed Response 2-pt & 1-pt | RLA 3-EOC',
    description:
      'Short constructed-response checklists for Grades 3 through EOC RLA. Reading SCR 0–2 (answer + evidence). Writing SCR 0–1. Google Slides deck + 4 PDFs.',
    price: '$4.99',
    category: 'score-desk',
    featured: true,
  },
  {
    id: '18940440',
    href: `${TPT}/Grades-35-STAAR-ECR-Practice-Prompts-Bundle-Examples-Templates-Rubrics-18940440`,
    image: '/images/covers/tpt-18940440-cover-77f4c1c3.jpg',
    title: 'Grades 3–5 STAAR ECR Practice Prompts Bundle | Examples, Templates & Rubrics',
    description:
      'All three STAAR ECR Practice packs for Grades 3, 4, and 5 in one bundle: 24 original practice sets and 30 original Texas passages, with ECR examples, planning templates, self-scoring checklists, teacher answer guides, and editable PowerPoint decks for every grade. Grade 3: 66 printable pages + 49-slide deck. Grade 4: 73 printable pages + 64-slide deck. Grade 5: 73 printable pages + 70-slide deck. TEKS 3/4/5.7(B), 3/4/5.7(C), 3/4/5.12(B), 3/4/5.12(C). Bought one at a time the three packs are $14.97.',
    price: '$11.99',
    originalPrice: '$14.97',
    category: 'score-desk',
    featured: true,
  },
  {
    id: '18939247',
    href: `${TPT}/ECR-Practice-Grade-3-STAAR-ECR-Prompts-Examples-Template-Self-Scoring-18939247`,
    image: '/images/covers/tpt-18939247-cover-de0ce251.jpg',
    title: 'ECR Practice Grade 3 | STAAR ECR Prompts, Examples & Template + Self-Scoring',
    description:
      'Weekly Grade 3 STAAR ECR practice: 10 original Texas passages in 8 sets, with an ECR planning template and annotated Grade 3 model responses. Students read a passage, plan, write, and self-score on Development and Organization of Ideas (0–3) and Conventions (0–2), aligned to TEA\'s Spring 2026 0–10 rubric. TEKS 3.7(B), 3.7(C), 3.12(B), 3.12(C). 51-page student packet, 12-page teacher answer guide, and a 49-slide editable PPTX deck.',
    price: '$4.99',
    category: 'score-desk',
    featured: true,
  },
  {
    id: '18941903',
    href: `${TPT}/STAAR-ECR-Prompts-Mega-Bundle-Grades-3-5-ECR-SCR-Writing-Organizers-Stems-18941903`,
    image: '/images/covers/tpt-18941903-cover-2d767f49.jpg',
    title: 'STAAR ECR Prompts Mega-Bundle | Grades 3-5 ECR & SCR Writing, Organizers, Stems',
    description:
      'All five Teach4 Texas STAAR writing resources for Grades 3–5 in one mega-bundle: ECR Practice for Grade 3, Grade 4, and Grade 5, plus ECR & SCR Graphic Organizers, Sentence Stems & Templates, and STAAR ECR Rubric Posters + Recording Sheets. 24 original ECR practice sets built on 30 original Texas passages, planning organizers and sentence stems for informational and argumentative ECRs and for SCRs, and rubric posters for the STAAR ECR scoring traits. Bought separately the five resources are $25.95.',
    price: '$16.99',
    originalPrice: '$25.95',
    category: 'score-desk',
    featured: true,
  },
  {
    id: '18925477',
    href: `${TPT}/ECR-Practice-Grade-4-STAAR-ECR-Prompts-with-Original-Passages-Self-Scoring-18925477`,
    image: '/images/covers/tpt-18925477-cover-95577df4.jpg',
    title: 'ECR Practice Grade 4 | STAAR ECR Prompts with Original Passages + Self-Scoring',
    description:
      'Weekly Grade 4 STAAR ECR practice: 10 original passages in 8 sets. Students read a passage, plan, write, and self-score on Development and Organization of Ideas (0–3) and Conventions (0–2). TEKS 4.7(B), 4.7(C), 4.12(B), 4.12(C). 57-page student packet, 13-page teacher answer guide with 2 annotated models, and a 64-slide editable PPTX deck.',
    price: '$4.99',
    category: 'score-desk',
    featured: true,
  },
  {
    id: '18939302',
    href: `${TPT}/ECR-Practice-Grade-5-STAAR-ECR-Prompts-Examples-Template-Self-Scoring-18939302`,
    image: '/images/covers/tpt-18939302-cover-b9f0ca40.jpg',
    title: 'ECR Practice Grade 5 | STAAR ECR Prompts, Examples & Template + Self-Scoring',
    description:
      'Weekly Grade 5 STAAR ECR practice: 10 original Texas passages in 8 sets, with a 1-page ECR planner template and 2 annotated Grade 5 model responses. Students read a passage, plan, write, and self-score on Development and Organization of Ideas (0–3) and Conventions (0–2), aligned to the TEA Spring 2026 0–10 two-scorer rubric. TEKS 5.7(B), 5.7(C), 5.12(B), 5.12(C). 57-page student packet, 13-page teacher answer guide, and a 70-slide editable PPTX deck.',
    price: '$4.99',
    category: 'score-desk',
    featured: true,
  },
  {
    id: '18940721',
    href: `${TPT}/STAAR-ECR-SCR-Graphic-Organizers-Sentence-Stems-Templates-Grades-35-18940721`,
    image: '/images/covers/tpt-18940721-cover-0eefeabe.jpg',
    title: 'STAAR ECR & SCR Graphic Organizers, Sentence Stems & Templates | Grades 3–5',
    description:
      'Grades 3–5 STAAR RLA printable planners, sentence stems, and student self-checklists for the extended constructed response (ECR) and the short constructed response (SCR), for use with any reading passage or prompt. Informational, Argumentative/Opinion, and Paired-Passage ECR Planners, an SCR Quick Organizer (0–2), and lined drafting pages in color and low-ink black & white. 5 sentence stem reference pages in 3 tiers (Starter, Core, Stretch) plus cut-apart desk strips. ECR Self-Score Checklist and SCR Quick Check. 6-page teacher guide and an 18-slide editable deck. TEKS 3/4/5.7(B), 3/4/5.7(C), 3/4/5.12(B), 3/4/5.12(C).',
    price: '$4.99',
    category: 'score-desk',
    featured: true,
  },
  {
    id: '18942600',
    href: `${TPT}/STAAR-Revising-Editing-Checklists-Task-Cards-Sentence-Editing-Escape-G3-5-18942600`,
    image: '/images/covers/tpt-18942600-cover-55a21dce.jpg',
    title: 'STAAR Revising & Editing Checklists, Task Cards & Sentence Editing Escape G3-5',
    description:
      'Grades 3–5 STAAR Revising & Editing toolkit aligned to TEKS 3.11(C)-(D), 4.11(C)-(D), and 5.11(C)-(D): student-friendly CUPS & ARMS checklists, 16 STAAR-style revising and editing task cards, and a 4-station Sentence Editing Escape Room (The Lone Star Pressroom Rescue), in print PDF and 30 editable PowerPoint slides. Includes a 7-page teacher guide with answer key. 68 total pages & slides.',
    price: '$4.99',
    category: 'score-desk',
    featured: true,
  },
  {
    id: '18943944',
    href: `${TPT}/STAAR-Revising-Editing-Grammar-Escape-Rooms-Checklists-Bundle-Grades-35-18943944`,
    image: '/images/covers/tpt-18943944-cover-59c9ae2d.jpg',
    title: 'STAAR Revising, Editing & Grammar Escape Rooms + Checklists Bundle | Grades 3–5',
    description:
      'Three Teach4 Texas Grades 3–5 STAAR revising and editing resources in one bundle: the STAAR Grammar Boot Camp Escape Room for Editing & Revising, the Detective Grammar Escape Room for Subject-Verb Agreement, Pronouns & Commas (Grade 4), and the STAAR Revising & Editing Checklists, Task Cards & Sentence Editing Escape kit. Students learn the CUPS and ARMS checklists, practice with 16 STAAR-style revising and editing task cards, and review with three self-checking escape rooms. Aligned to TEKS 3/4/5.11(C)–(D). Bought separately the three resources are $14.97.',
    price: '$10.99',
    originalPrice: '$14.97',
    category: 'score-desk',
    featured: true,
  },
  {
    id: '18945127',
    href: `${TPT}/STAAR-RLA-Paired-Passages-SCR-Escape-Room-Grades-35-TEKS-18945127`,
    image: '/images/covers/tpt-18945127-cover-78e2d7ee.jpg',
    title: 'STAAR RLA Paired Passages & SCR Escape Room | Grades 3–5 TEKS',
    description:
      'No-prep Grades 3–5 STAAR RLA paired passages and short constructed response (SCR) escape room: students step into The Crystal Springs Vault and work through two original Texas paired passages, a realistic fiction story and an informational science article, across 4 illustrated stations to crack 4 Station Lock Codes and unlock the Final Master Vault, practicing TEA 0–2 SCR writing. Includes an 11-page teacher guide with answer key and scored SCR exemplars, 15 pages of student printables, and a 36-slide PowerPoint deck. 62 pages & slides.',
    price: '$4.99',
    category: 'score-desk',
    featured: true,
  },
  {
    id: '18946809',
    href: `${TPT}/Grades-35-STAAR-Grammar-Editing-Escape-Rooms-Complete-4-Pack-Bundle-18946809`,
    image: '/images/covers/tpt-18946809-cover-8a685316.jpg',
    title: 'Grades 3–5 STAAR Grammar & Editing Escape Rooms Complete 4-Pack Bundle',
    description:
      'Four Teach4 Texas self-checking grammar escape rooms in one bundle: the STAAR Grammar Boot Camp (Editing & Revising, Grades 3–5), Grammar Galaxy (Parts of Speech, Grade 3), Detective Grammar (Subject-Verb Agreement, Pronouns & Commas, Grade 4), and Grammar Island Survivor (Conjunctions, Prepositions & Irregular Verbs, Grade 5). Students play in Present mode; a wrong answer shows a hint that teaches the rule and returns the student to the same question. Bought separately the four escape rooms are $19.96.',
    price: '$14.99',
    originalPrice: '$19.96',
    category: 'score-desk',
    featured: true,
  },
  {
    id: '18949276',
    href: `${TPT}/STAAR-Revising-Editing-Practice-Passages-Task-Cards-Grades-3-5-18949276`,
    image: '/images/covers/tpt-18949276-cover-ea1b32d3.jpg',
    title: 'STAAR Revising & Editing Practice Passages & Task Cards | Grades 3-5',
    description:
      'STAAR RLA revising and editing practice for Grades 3–5: 6 original Texas student draft passages written in STAAR student-paper style with numbered sentences, and 30 STAAR-style multiple-choice questions (18 revising, 12 editing). Revising covers combining, adding, and deleting sentences, transitions, word choice, and closing sentences; editing covers capitalization, verb tense, possessive apostrophes, commas, spelling, and homophones. Includes a 10-page teacher guide and answer key, 13 pages of practice passages, 30 task cards, a recording sheet, and a 39-slide PowerPoint deck. 55 printable pages + 39 slides.',
    price: '$4.99',
    category: 'score-desk',
    featured: true,
  },
  {
    id: '17493690',
    href: `${TPT}/RACE-Constructed-Response-Posters-Daily-Practice-Grades-3-5-17493690`,
    image: '/images/covers/tpt-17493690-cover-fa91c680.jpg',
    title: 'RACE Constructed Response Posters | Daily Practice | Grades 3-5',
    description:
      'Restate, Answer, Cite, and Explain posters plus a 4-in-1 mini set for desks. Daily practice language, not the official STAAR rubric.',
    price: '$3.99',
    category: 'score-desk',
    featured: true,
  },
  {
    id: '17696158',
    href: `${TPT}/Texas-Grade-3-Morning-Work-4-Weeks-TEKS-Warmups-Print-17696158`,
    image: '/images/covers/tpt-17696158-cover-ea862fb5.jpg',
    title: 'Texas Grade 3 Morning Work — 4 Weeks TEKS Warmups (Print)',
    description:
      'TEKS-tagged Grade 3 Math + RLA morning warmups, 4 weeks / 16 days, Print (TPT Easel digital option). Cadet Corps pages labeled with Texas TEKS (not Common Core). Not an escape room.',
    price: '$4.99',
    category: 'classroom',
    featured: true,
  },
  {
    id: '17751292',
    href: `${TPT}/Texas-Grade-4-Morning-Work-4-Weeks-TEKS-Warmups-Print-Easel-17751292`,
    image: '/images/covers/tpt-17751292-cover-2adda0a1.jpg',
    title: 'Texas Grade 4 Morning Work — 4 Weeks TEKS Warmups (Print + Easel)',
    description:
      'Texas Grade 4 Morning Work: 4 weeks / 16 days of TEKS warmups for math and reading and writing, one Math page and one Reading and Writing page per day. Start Here guide, 32 student pages, and an 8-page answer key. Print double-sided, or use in TPT Easel.',
    price: '$4.99',
    category: 'classroom',
    featured: true,
  },
  {
    id: '17812227',
    href: `${TPT}/Halloween-Escape-Room-Grade-4-STAAR-Math-TEKS-44D-44E-45A-17812227`,
    image: '/images/covers/tpt-17812227-cover-83320eba.jpg',
    title: 'Halloween Escape Room | Grade 4 STAAR Math | TEKS 4.4D 4.4E 4.5A',
    description:
      'Grade 4 STAAR Math Halloween escape room: 4 fall scenes + a Harvest Moon Gate boss, 20 self-checking single-answer items for TEKS 4.4D, 4.4E, 4.5A (multiply up to 4×1 and 2×2, represent quotients with arrays, area models, or equations, multi-step strip diagrams). Cadet Corps Google Slides + printable Student Missions. Kid-safe, not horror.',
    price: '$4.99',
    category: 'vault',
  },
  {
    id: '17850252',
    href: `${TPT}/Thanksgiving-Escape-Room-Grade-4-STAAR-Math-TEKS-43E-44H-48C-17850252`,
    image: '/images/covers/tpt-17850252-cover-a5937c03.jpg',
    title: 'Thanksgiving Escape Room | Grade 4 STAAR Math | TEKS 4.3E 4.4H 4.8C',
    description:
      'Grade 4 STAAR math Thanksgiving escape room. 20 STAAR 2.0-style word problems for TEKS 4.3E, 4.4H, 4.8C (add/subtract fractions with equal denominators, divide and interpret remainders, measurement problems with time, liquid volume, mass, and money). 4 feast scenes + Gratitude Gate boss. Self-checking Cadet Corps Google Slides + printable missions. Not a bare-facts worksheet.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '17547396',
    href: `${TPT}/Hispanic-Heritage-Scavenger-Hunt-Grade-3-STAAR-Math-TEKS-34A-34F-35E-17547396`,
    // Paused on TPT 2026-12-08 ~1:58pm CT (product URL 301s to the store). Kept here for relisting.
    paused: true,
    image: '/images/covers/tpt-17547396-cover-c1a0f2bb.jpg',
    title: 'Hispanic Heritage Scavenger Hunt | Grade 3 STAAR Math | TEKS 3.4A 3.4F 3.5E',
    description:
      'Grade 3 STAAR math scavenger hunt for Hispanic Heritage Month. Stations for TEKS 3.4A, 3.4F, 3.5E (addition/subtraction within 1,000, multiplication facts, number-pair tables). Self-checking Cadet Corps Google Slides + printable missions. Not a color-by-code worksheet pack.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '17547135',
    href: `${TPT}/Brain-Teasers-Math-Logic-Lab-Grade-3-Money-Rounding-Compare-TEKS-34C-34B-32D-17547135`,
    image: '/images/covers/tpt-17547135-cover-e4c6c4e7.jpg',
    title: 'Brain Teasers Math Logic Lab Grade 3 Money Rounding Compare TEKS 3.4C 3.4B 3.2D',
    description:
      'Grade 3 math logic brain teasers covering money (TEKS 3.4C), rounding (3.4B), and comparing numbers (3.2D).',
    price: '$4.99',
    category: 'vault',
  },
  {
    id: '17538014',
    href: `${TPT}/Crack-the-Code-Math-Mystery-Grade-3-Multiplication-Division-TEKS-34E-34H-35B-17538014`,
    image: '/images/covers/tpt-17538014-cover-0a00a548.jpg',
    title: 'Crack the Code Math Mystery Grade 3 Multiplication Division TEKS 3.4E 3.4H 3.5B',
    description:
      'Grade 3 STAAR math crack-the-code mystery. Multiplication facts, arrays, and strip-diagram equations across Cipher Lab, Number Grid, Array Alley, Clue Desk, and Final Code. Not an escape room reprint. Not a seasonal holiday pack.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '17517520',
    href: `${TPT}/Labor-Day-Math-Escape-Room-Grade-3-STAAR-Review-TEKS-34K-34G-35A-17517520`,
    image: '/images/covers/tpt-17517520-cover-24e93493.jpg',
    title: 'Labor Day Math Escape Room | Grade 3 STAAR Review | TEKS 3.4K 3.4G 3.5A',
    description:
      'Grade 3 STAAR math Labor Day escape room. Parade Depot, Helper Station, Weekend Market, Town Picnic. Self-checking Google Slides + printable missions. TEKS 3.4K, 3.4G, 3.5A.',
    price: '$3.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '17516930',
    href: `${TPT}/First-Day-of-School-Scavenger-Hunt-Grade-4-STAAR-Math-TEKS-42B-44A-44H-17516930`,
    image: '/images/covers/tpt-17516930-cover-32fea79f.jpg',
    title: 'First Day of School Scavenger Hunt | Grade 4 STAAR Math | TEKS 4.2B 4.4A 4.4H',
    description:
      'Grade 4 STAAR math scavenger hunt for the first week of school. Word problems, expanded notation, digit value through 1,000,000,000, and STAAR 2.0 items.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '17506345',
    href: `${TPT}/Back-to-School-Escape-Room-Grade-3-Math-Place-Value-Rounding-TEKS-32A-32C-34A-17506345`,
    image: '/images/covers/tpt-17506345-cover-7274b485.jpg',
    title: 'Back to School Escape Room Grade 3 Math Place Value Rounding TEKS 3.2A 3.2C 3.4A',
    description:
      'Grade 3 STAAR math escape room for the first week of school. Word problems, expanded notation, rounding to 10 or 100, and STAAR 2.0 items.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '17500215',
    href: `${TPT}/Number-Vault-G7-STAAR-Math-Escape-Room-TEKS-73B-74A-74D-711A-17500215`,
    image: '/images/covers/tpt-17500215-cover-20ed5256.jpg',
    title: 'Number Vault G7 STAAR Math Escape Room | TEKS 7.3B 7.4A 7.4D 7.11A',
    description:
      'Grade 7 STAAR math escape room. Four missions plus a boss lock: integers, rates, percent, and two-step equations.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '17468013',
    href: `${TPT}/Archive-Vault-English-I-STAAR-EOC-TEKS-E19C-E19D-E18A-Google-Slides-17468013`,
    image: '/images/covers/tpt-17468013-cover-c1578afa.jpg',
    title: 'Archive Vault English I STAAR EOC | TEKS E1.9C E1.9D E1.8A | Google Slides',
    description:
      'English I STAAR EOC escape room. Revising and editing drafts plus reading items on original literary and informational selections.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '17468482',
    href: `${TPT}/Cycle-Vault-Biology-STAAR-EOC-Escape-Room-TEKS-B6A-B6C-B6B-Google-Slides-17468482`,
    image: '/images/covers/tpt-17468482-cover-6bca6308.jpg',
    title: 'Cycle Vault Biology STAAR EOC Escape Room | TEKS B.6A B.6C B.6B | Google Slides',
    description:
      'Biology STAAR EOC escape room. Cell cycle, mitosis, DNA replication, and how disruption of the cycle relates to cancer.',
    price: '$4.99',
    category: 'vault',
    featured: true,
  },
  {
    id: '17478715',
    href: `${TPT}/Number-Vault-K-Math-Escape-Room-TEKS-K2I-K3A-K2G-17478715`,
    image: '/images/covers/tpt-17478715-cover-b4c7d7ac.jpg',
    title: 'Number Vault K Math Escape Room | TEKS K.2I K.3A K.2G',
    description:
      'Kindergarten math escape room. Making numbers to 10, joining and separating stories within 10, and comparing sets to 20. Kindergarten math, not STAAR.',
    price: '$4.99',
    category: 'vault',
  },
  {
    id: '17478343',
    href: `${TPT}/Number-Vault-G1-Math-Escape-Room-TEKS-12B-13B-15F-17478343`,
    image: '/images/covers/tpt-17478343-cover-5921945a.jpg',
    title: 'Number Vault G1 Math Escape Room | TEKS 1.2B 1.3B 1.5F',
    description:
      'Grade 1 math escape room. Tens and ones to 120, joining, separating and comparing stories within 20, and the unknown number in an equation or strip diagram.',
    price: '$4.99',
    category: 'vault',
  },
  {
    id: '17477971',
    href: `${TPT}/Number-Vault-G2-Math-Escape-Room-TEKS-22A-24C-27C-17477971`,
    image: '/images/covers/tpt-17477971-cover-322bce3d.jpg',
    title: 'Number Vault G2 Math Escape Room | TEKS 2.2A 2.4C 2.7C',
    description:
      'Grade 2 math escape room. Place value to 1,200, one- and two-step word problems within 1,000, and number sentences and strip diagrams with an unknown.',
    price: '$4.99',
    category: 'vault',
  },
  {
    id: '18944935',
    href: `${TPT}/Grades-35-STAAR-Math-Number-Vault-Escape-Rooms-Bundle-18944935`,
    image: '/images/covers/tpt-18944935-cover-10d47f6b.jpg',
    title: 'Grades 3–5 STAAR Math Number Vault Escape Rooms Bundle',
    description:
      'Three Teach4 Texas Number Vault escape rooms in one bundle: the Grade 3 Number Vault (multiplication and division word problems), the Grade 4 Number Vault (place value, remainders, and equations), and the Grade 5 Number Vault (decimal multiplication and equations). In each vault, cadets clear 4 gates to earn chips that spell O-P-E-N, then open the Vault Lock. All items are STAAR-style multiple choice, and the Google Slides games check answers themselves. Bought separately the three escape rooms are $14.97.',
    price: '$11.99',
    originalPrice: '$14.97',
    category: 'vault',
    featured: true,
  },
  {
    id: '17460089',
    href: `${TPT}/3rd-Grade-Math-Escape-Room-Multiplication-Division-Word-Problems-TEKS-34K-17460089`,
    image: '/images/covers/tpt-17460089-cover-4c86edbc.jpg',
    title: '3rd Grade Math Escape Room | Multiplication & Division Word Problems | TEKS 3.4K',
    description:
      'Grade 3 STAAR math escape room. Word problems, multiple-choice, arrays, and strip diagrams. Self-checking Google Slides.',
    price: '$4.99',
    category: 'vault',
  },
  {
    id: '17455809',
    href: `${TPT}/Number-Vault-Grade-4-STAAR-Math-Escape-Room-TEKS-44H-45A-42B-Google-Slides-17455809`,
    image: '/images/covers/tpt-17455809-cover-28131cab.jpg',
    title: 'Number Vault Grade 4 STAAR Math Escape Room | TEKS 4.4H 4.5A 4.2B |Google Slides',
    description:
      'Grade 4 STAAR math escape room. Word problems, multiple-choice, equations with a letter for the unknown, and strip diagrams.',
    price: '$4.99',
    category: 'vault',
  },
  {
    id: '17460004',
    href: `${TPT}/5th-Grade-Math-Escape-Room-STAAR-Review-Decimal-Multiplication-Equations-17460004`,
    image: '/images/covers/tpt-17460004-cover-ba8ce502.jpg',
    title: '5th Grade Math Escape Room | STAAR Review | Decimal Multiplication & Equations',
    description:
      'Grade 5 STAAR math escape room. Word problems, multiple-choice, equations with a letter, and decimal place value through thousandths.',
    price: '$4.99',
    category: 'vault',
  },
  {
    id: '17460207',
    href: `${TPT}/Number-Vault-Grade-6-STAAR-Math-Escape-Room-TEKS-63E-65B-610AGoogle-Slides-17460207`,
    image: '/images/covers/tpt-17460207-cover-cfc4297e.jpg',
    title: 'Number Vault Grade 6 STAAR Math Escape Room | TEKS 6.3E 6.5B 6.10A|Google Slides',
    description:
      'Grade 6 STAAR math escape room. Rationals, ratios, percents, and one-step equations. Self-checking Google Slides.',
    price: '$4.99',
    category: 'vault',
  },
  {
    id: '17476508',
    href: `${TPT}/History-Vault-Grade-8-STAAR-US-History-Escape-Room-TEKS-82A-83A-84A-84C-17476508`,
    image: '/images/covers/tpt-17476508-cover-e3ac8684.jpg',
    title: 'History Vault Grade 8 STAAR US History Escape Room | TEKS 8.2A 8.3A 8.4A 8.4C',
    description:
      'Grade 8 US History STAAR escape room for Colonies through Revolution. STAAR 2.0 style with public-domain document lines.',
    price: '$4.99',
    category: 'vault',
  },
  {
    id: '17467685',
    href: `${TPT}/Science-Vault-Grade-8-STAAR-Escape-Room-TEKS-86E-87A-87B-Google-Slides-17467685`,
    image: '/images/covers/tpt-17467685-cover-e69ab085.jpg',
    title: 'Science Vault Grade 8 STAAR Escape Room | TEKS 8.6E 8.7A 8.7B | Google Slides',
    description:
      'Grade 8 Science STAAR escape room. Conservation of mass, Newton’s Second Law, and Newton’s three laws in systems.',
    price: '$4.99',
    category: 'vault',
  },
  {
    id: '17467264',
    href: `${TPT}/Equation-Vault-Algebra-I-STAAR-EOC-TEKS-A5A-A8A-A9C-Google-Slides-17467264`,
    image: '/images/covers/tpt-17467264-cover-7b19e0f9.jpg',
    title: 'Equation Vault Algebra I STAAR EOC | TEKS A.5A A.8A A.9C | Google Slides',
    description:
      'Algebra I STAAR EOC escape room. Linear equations, exponential functions, and quadratics with real solutions.',
    price: '$4.99',
    category: 'vault',
  },
  {
    id: '15602263',
    href: `${TPT}/TIA-Portfolio-Guide-Texas-Teacher-Incentive-Allotment-Roadmap-2026-27-15602263`,
    image: '/images/covers/tpt-15602263-cover-b79950eb.jpg',
    title: 'TIA Portfolio Guide | Texas Teacher Incentive Allotment Roadmap | 2026-27',
    description:
      'Editable guide to building a TIA portfolio for Recognized, Exemplary, or Master designation.',
    price: '$2.99',
    category: 'score-desk',
    featured: true,
  },
  {
    id: '18941354',
    href: `${TPT}/TExES-STR-293-Constructed-Response-Practice-4-Domain-Review-Kit-Study-Aid-18941354`,
    image: '/images/covers/tpt-18941354-cover-418b67a9.jpg',
    title: 'TExES STR 293 Constructed-Response Practice + 4-Domain Review Kit | Study Aid',
    description:
      'TExES Science of Teaching Reading (293) study aid for Texas EC–6 teacher candidates and K–5 reading teachers. 44 printable PDF pages: Start Here + 2-, 4-, and 6-week study calendars (7 pages); Constructed-Response Practice Pack with 8 original K–5 student-case scenarios, a 4-quadrant planning organizer, a self-scoring rubric, and 8 annotated model responses (20 pages); and 4 one-page domain review sheets plus 48 Science of Reading vocabulary flashcards (17 pages).',
    price: '$9.99',
    category: 'classroom',
    featured: true,
  },
  {
    id: '18948422',
    href: `${TPT}/TExES-Core-Subjects-EC-6-391-Study-Practice-Kit-5-Subtests-Print-PPTX-18948422`,
    image: '/images/covers/tpt-18948422-cover-3679ca8c.jpg',
    title: 'TExES Core Subjects EC-6 (391) Study & Practice Kit | 5 Subtests Print + PPTX',
    description:
      'Quick-reference study and practice kit for Texas teacher candidates preparing for all five subtests of the TExES Core Subjects EC-6 (391) exam. Organizes every official subtest blueprint (901–905) into 2-page cheat sheets, with 50 original multiple-choice practice questions (10 per subtest) and complete teaching rationales. Includes a 12-page exam blueprint and cheat sheets PDF, 15 pages of practice questions and a recording sheet, a 12-page answer key with rationales, and a 38-slide PowerPoint study and drill deck. 77 pages & slides. Independent study resource; not affiliated with TEA or Pearson / NES.',
    price: '$9.99',
    category: 'classroom',
    featured: true,
  },
  {
    id: '19042498',
    href: `${TPT}/TExES-Educational-Diagnostician-EC-12-253-Exam-Prep-CR-Pack-PrintPPTX-19042498`,
    image: '/images/covers/tpt-19042498-cover-f1ce8c35.jpg',
    title: 'TExES Educational Diagnostician EC-12 (253) Exam Prep & CR Pack | Print+PPTX',
    description:
      'Original Teach4 Texas exam prep and constructed-response pack for the TExES Educational Diagnostician EC–12 (253) exam, based on the Pearson TX NESINC Exam 253 framework (19 TAC §239.80–§239.86). Covers all 4 domains and 8 competencies (001–008), with 48 scenario-based selected-response questions, 3 multi-exhibit constructed-response case studies, and 40 flashcards. Includes 97 pages & slides (67 printable PDF pages + 30 PowerPoint slides). Independent study resource; not affiliated with TEA or Pearson.',
    price: '$9.99',
    category: 'classroom',
    coverAspect: '1:1',
    featured: true,
  },
  {
    id: '15593390',
    href: `${TPT}/T-TESS-Observation-Prep-Kit-Pre-Post-Conference-Templates-Evidence-Log-15593390`,
    image: '/images/covers/tpt-15593390-cover-ecce139c.jpg',
    title: 'T-TESS Observation Prep Kit | Pre & Post Conference Templates | Evidence Log',
    description:
      'Domain-by-domain planning guides, pre/post observation templates, evidence log, and self-scoring for all 16 dimensions.',
    price: '$6.99',
    category: 'classroom',
  },
  {
    id: '18573905',
    href: `${TPT}/T-TESS-Evidence-Binder-Mid-Year-Conference-Prep-Goal-Progress-Kit-18573905`,
    image: '/images/covers/tpt-18573905-cover-46217410.jpg',
    title: 'T-TESS Evidence Binder & Mid-Year Conference Prep | Goal Progress Kit',
    description:
      'Mid-year T-TESS evidence tracker, goal-progress check, and conference-prep sheets for all 16 dimensions. Editable and printable.',
    price: '$5.99',
    category: 'classroom',
  },
  {
    id: '18943620',
    href: `${TPT}/T-TESS-Evidence-Binder-Domain-1-4-Artifact-Trackers-Observation-Lesson-Plans-18943620`,
    image: '/images/covers/tpt-18943620-cover-232fd669.jpg',
    title: 'T-TESS Evidence Binder, Domain 1-4 Artifact Trackers & Observation Lesson Plans',
    description:
      'T-TESS evidence binder kit for Texas teachers (K–12, all subjects): painted binder covers, spine labels, and Domain 1–4 section dividers, Domain 1–4 artifact and evidence trackers covering all 16 dimensions, formal observation lesson plan templates, and 18 editable PowerPoint slides. 58 total pages & slides. Independent resource, not affiliated with TEA.',
    price: '$5.99',
    category: 'classroom',
    featured: true,
  },
  {
    id: '18944701',
    href: `${TPT}/T-TESS-Complete-Evaluation-Appraisal-Prep-Bundle-18944701`,
    image: '/images/covers/tpt-18944701-cover-bb923b20.jpg',
    title: 'T-TESS Complete Evaluation & Appraisal Prep Bundle',
    description:
      'Three Teach4 Texas T-TESS resources in one bundle: the T-TESS Observation Prep Kit, the T-TESS Mid-Year Evidence + Goal-Progress Kit, and the T-TESS Evidence Binder with Domain 1–4 Artifact Trackers & Observation Lesson Plans. Covers all 4 T-TESS domains and 16 dimensions, from beginning-of-year binder setup and each observation to the mid-year check-in and end-of-year conference. Bought separately the three resources are $18.97. Independent resource, not affiliated with TEA.',
    price: '$13.99',
    originalPrice: '$18.97',
    category: 'classroom',
    featured: true,
  },
  {
    id: '15602401',
    href: `${TPT}/Student-Growth-Tracker-STAAR-Readiness-Data-Dashboard-Google-Sheets-15602401`,
    image: '/images/covers/tpt-15602401-cover-f99614eb.jpg',
    title: 'Student Growth Tracker | STAAR Readiness Data Dashboard | Google Sheets',
    description:
      'Google Sheets template that tracks student growth across assessments and flags students for intervention. Useful for PLC meetings and parent conferences.',
    price: '$5.99',
    category: 'classroom',
  },
  {
    id: '15602134',
    href: `${TPT}/STAAR-Math-Lesson-Plans-Grades-3-5-Hands-On-TEKS-Lessons-Google-Slides-15602134`,
    image: '/images/covers/tpt-15602134-cover-82f75267.jpg',
    title: 'STAAR Math Lesson Plans Grades 3-5 | Hands-On TEKS Lessons + Google Slides',
    description:
      'Five complete hands-on math lessons with STAAR 2.0 question types for grades 3, 4, and 5.',
    price: '$9.99',
    category: 'classroom',
  },
  {
    id: '15602165',
    href: `${TPT}/STAAR-Aligned-RLA-Lesson-Plans-Grades-3-5-Inference-Poetry-Debate-Passages-15602165`,
    image: '/images/covers/tpt-15602165-cover-a69b3ea2.jpg',
    title: 'STAAR-Aligned RLA Lesson Plans Grades 3-5 | Inference, Poetry, Debate, Passages',
    description:
      'Five reading and writing lessons that embed STAAR 2.0 question types for grades 3–5.',
    price: '$9.99',
    category: 'classroom',
  },
  {
    id: '18948580',
    href: `${TPT}/5th-Grade-STAAR-Science-Vocabulary-Review-Task-Cards-202427-TEKS-Digital-18948580`,
    image: '/images/covers/tpt-18948580-cover-2592bfe5.jpg',
    title: '5th Grade STAAR Science Vocabulary & Review Task Cards | 2024–27 TEKS Digital',
    description:
      '32 original 5th grade STAAR science vocabulary and review task cards for print-and-cut classroom stations or whole-group PowerPoint projection. Every card highlights a high-frequency Grade 5 science vocabulary term in a realistic Texas science scenario, across all 4 strands: Matter & Energy, Force, Motion & Energy, Earth & Space, and Organisms & Environments. Aligned to the current 2024–27 Texas Science TEKS for Grade 5. Includes a 10-page teacher guide and answer key, the printable task card set, an ink-friendly recording sheet, and a 41-slide PowerPoint deck. 63 pages & slides.',
    price: '$4.99',
    category: 'classroom',
    featured: true,
  },
  {
    id: '15602216',
    href: `${TPT}/STAAR-Science-Lesson-Plans-Grades-5-8-Hands-On-Labs-Current-TEKS-15602216`,
    image: '/images/covers/tpt-15602216-cover-c8e3d238.jpg',
    title: 'STAAR Science Lesson Plans Grades 5 & 8 | Hands-On Labs | Current TEKS',
    description:
      'Five hands-on science lesson plans for 5th and 8th grade, including labs and review activities aligned to TEKS.',
    price: '$9.99',
    category: 'classroom',
  },
  {
    id: '15609299',
    href: `${TPT}/STAAR-Math-Task-Cards-Grade-3-32-TEKS-Aligned-Questions-with-Visuals-15609299`,
    image: '/images/covers/tpt-15609299-cover-ad1cb69c.jpg',
    title: 'STAAR Math Task Cards Grade 3 | 32 TEKS-Aligned Questions with Visuals',
    description:
      '32 Grade 3 math task cards covering major TEKS with STAAR 2.0-style items. About half include visual aids.',
    price: '$4.99',
    category: 'classroom',
  },
  {
    id: '15609323',
    href: `${TPT}/STAAR-Math-Task-Cards-Grade-4-32-TEKS-Aligned-Questions-with-Visuals-15609323`,
    image: '/images/covers/tpt-15609323-cover-ab7c6039.jpg',
    title: 'STAAR Math Task Cards Grade 4 | 32 TEKS-Aligned Questions with Visuals',
    description:
      '32 Grade 4 math task cards covering TEKS 4.2–4.10 with STAAR 2.0-style items. About half include visual aids.',
    price: '$4.99',
    category: 'classroom',
  },
  {
    id: '17470369',
    href: `${TPT}/STAAR-Math-Game-Show-Grade-3-TEKS-Review-Live-Classroom-No-Prep-17470369`,
    image: '/images/covers/tpt-17470369-cover-5aeb14c9.jpg',
    title: 'STAAR Math Game Show Grade 3 TEKS Review Live Classroom | No Prep',
    description:
      'Hosted live Grade 3 math game show. Redeem the access code, project the 5×5 board, students join with a room code. 25 original items and two Bonus Wagers.',
    price: '$4.99',
    category: 'classroom',
  },
  {
    id: '15601955',
    href: `${TPT}/Summer-STAAR-Review-Game-Show-Style-Math-RLA-Grades-3-5-15601955`,
    image: '/images/covers/tpt-15601955-cover-5a6fc25e.jpg',
    title: 'Summer STAAR Review Game Show Style: Math & RLA (Grades 3-5)',
    description:
      'Interactive game-show-style review covering Math and RLA. Three complete boards (one per grade) with 150 questions.',
    price: '$7.99',
    category: 'classroom',
  },
  {
    id: '15950382',
    href: `${TPT}/STAAR-Grammar-Escape-Room-Editing-Revising-Grades-3-5-Google-Slides-15950382`,
    image: '/images/covers/tpt-15950382-cover-d75ce9c9.jpg',
    title: 'STAAR Grammar Escape Room | Editing & Revising | Grades 3-5 | Google Slides',
    description:
      'Digital escape room with five STAAR-style editing and revising missions on interactive Google Slides. Grades 3–5.',
    price: '$4.99',
    category: 'classroom',
  },
  {
    id: '15602049',
    href: `${TPT}/Grammar-Escape-Room-Parts-of-Speech-3rd-Grade-Digital-Google-Slides-Activity-15602049`,
    image: '/images/covers/tpt-15602049-cover-38736932.jpg',
    title: 'Grammar Escape Room | Parts of Speech | 3rd Grade Digital Google Slides Activity',
    description:
      'Interactive digital escape room: five planets of parts-of-speech puzzles on Google Slides for 3rd grade.',
    price: '$4.99',
    category: 'classroom',
  },
  {
    id: '15602066',
    href: `${TPT}/Grammar-Escape-Room-Subject-Verb-Agreement-Pronouns-Commas-4th-Grade-15602066`,
    image: '/images/covers/tpt-15602066-cover-8d9dff6d.jpg',
    title: 'Grammar Escape Room | Subject-Verb Agreement, Pronouns & Commas | 4th Grade',
    description:
      'Interactive digital grammar mystery. Five crime-scene challenges covering agreement, pronouns, and commas.',
    price: '$4.99',
    category: 'classroom',
  },
  {
    id: '15602085',
    href: `${TPT}/Grammar-Escape-Room-Conjunctions-Prepositions-Irregular-Verbs-5th-Grade-15602085`,
    image: '/images/covers/tpt-15602085-cover-53e3eccb.jpg',
    title: 'Grammar Escape Room | Conjunctions, Prepositions & Irregular Verbs | 5th Grade',
    description:
      'Interactive digital escape room with five grammar challenges on conjunctions, verb tenses, and prepositional phrases.',
    price: '$4.99',
    category: 'classroom',
  },
  {
    id: '15602107',
    href: `${TPT}/The-Haunted-Grammar-House-Grammar-Escape-Room-Grades-3-5-Google-Slides-15602107`,
    image: '/images/covers/tpt-15602107-cover-c32658cb.jpg',
    title: 'The Haunted Grammar House | Grammar Escape Room | Grades 3-5 Google Slides',
    description:
      'Grammar escape room for grades 3–5 with three difficulty levels, from capitalization through advanced editing.',
    price: '$4.99',
    category: 'classroom',
  },
  {
    id: '18941975',
    href: `${TPT}/STAAR-Encouragement-Test-Motivation-Kit-Notes-Desk-Tags-Certificates-G35-18941975`,
    image: '/images/covers/tpt-18941975-cover-25632826.jpg',
    title: 'STAAR Encouragement & Test Motivation Kit | Notes, Desk Tags, Certificates G3–5',
    description:
      'Grades 3–5 STAAR encouragement and test motivation kit with growth-mindset encouragement notes, desk tent cards, effort certificates, punch cards, a class tracker, and morning-of-test pep-talk slides. 20 painted encouragement note designs, 8 fold-and-stand desk tent cards, Reading Language Arts, Mathematics, Science, and All-Star Effort certificates, 4 motivation punch cards, and a 30-star class tracker, in color and ink-saver versions, plus a 3-page teacher guide and 17 editable slides. A motivation kit, not test questions.',
    price: '$4.99',
    category: 'classroom',
    featured: true,
  },
  {
    id: '15602003',
    href: `${TPT}/Spring-Testing-Motivation-Kit-STAAR-Pep-Rally-Posters-Desk-Notes-Grades-3-5-15602003`,
    image: '/images/covers/tpt-15602003-cover-69066573.jpg',
    title: 'Spring Testing Motivation Kit | STAAR Pep Rally Posters, Desk Notes | Grades 3-5',
    description:
      'Door decorations, motivational posters, bookmarks, and testing-tip cards to build confidence before STAAR.',
    price: '$4.99',
    category: 'classroom',
  },
  {
    id: '15601830',
    href: `${TPT}/Spring-Writing-Prompts-Grades-3-5-20-TEKS-Prompts-Graphic-Organizers-15601830`,
    image: '/images/covers/tpt-15601830-cover-66fa846c.jpg',
    title: 'Spring Writing Prompts Grades 3-5 | 20 TEKS Prompts + Graphic Organizers',
    description:
      '20 spring writing prompts for grades 3–5, each with a prompt page, graphic organizer, and lined writing page.',
    price: '$4.99',
    category: 'classroom',
  },
  {
    id: '15601925',
    href: `${TPT}/End-of-Year-Memory-Book-Reflection-Journal-Google-Slides-Grades-3-5-15601925`,
    image: '/images/covers/tpt-15601925-cover-723be2e2.jpg',
    title: 'End of Year Memory Book & Reflection Journal | Google Slides | Grades 3-5',
    description:
      'Memory book pages, academic reflection, writing prompts, and autograph pages for the end of the year.',
    price: '$4.99',
    category: 'classroom',
  },
  {
    id: '18290327',
    href: `${TPT}/Long-Vowel-Teams-Partner-Games-Grade-1-Edition-Lessons-8488-No-Prep-18290327`,
    image: '/images/covers/tpt-18290327-cover-54fa7d15.jpg',
    title: 'Long Vowel Teams Partner Games | Grade 1 Edition | Lessons 84–88 | No Prep',
    description:
      'Print-and-play set of five original partner games for Grade 1 long-vowel teams (ai/ay, ee/ea/ey, oa/ow/oe, ie/igh, and a mixed review). Texas TEKS 1.2.B.iii and 1.2.C.i (vowel teams). No prep beyond printing.',
    price: '$4.99',
    category: 'classroom',
  },
  {
    id: '18290364',
    href: `${TPT}/Long-Vowel-Teams-Partner-Games-Grade-2-Edition-Lessons-8488-No-Prep-18290364`,
    image: '/images/covers/tpt-18290364-cover-133125ad.jpg',
    title: 'Long Vowel Teams Partner Games | Grade 2 Edition | Lessons 84–88 | No Prep',
    description:
      'Print-and-play set of five original partner games for Grade 2 long-vowel teams (ai/ay, ee/ea/ey, oa/ow/oe, ie/igh, and a mixed review), with multisyllable vowel-team words and suffixes such as -ing, -ed, -er, and -est. Texas TEKS 2.2.B.iii, 2.2.C.i, and 2.2.B.vi (multisyllabic vowel teams and inflectional endings). No prep beyond printing.',
    price: '$4.99',
    category: 'classroom',
  },
  {
    id: '18939507',
    href: `${TPT}/Texas-Bluebonnet-2026-27-Voting-Kit-Reading-Passport-Ballot-Tally-Gr-3-6-18939507`,
    image: '/images/covers/tpt-18939507-cover-f4f7a466.jpg',
    title: 'Texas Bluebonnet 2026-27 Voting Kit | Reading Passport, Ballot & Tally (Gr 3-6)',
    description:
      'Print-and-go kit for the 2026–27 Texas Bluebonnet reading season and January class vote, for Grades 3–6 teachers and school librarians. Includes all 20 official 2026–27 titles and authors: student reading passport, printable and fillable voting ballot, 20 title cards, class tally and graphing pages (Math Connection TEKS 3.8(A), 4.9(A), 5.9(A)), and English and Spanish parent letters. 6 print-ready PDFs, 30 pages, in color and low-ink versions.',
    price: '$4.99',
    category: 'classroom',
    featured: true,
  },
];

export const SCORE_DESK_APP = {
  href: '/tools',
  title: 'Score Desk',
  description:
    'Score a STAAR ECR or SCR stack locally. Build a TEKS rubric, print the student checklist, and keep a BOY→EOY growth snapshot. Nothing is uploaded.',
  cta: 'Open Score Desk',
  externalHref: SCORE_DESK_URL,
};

export const listingsByCategory = (category: TptCategory) =>
  TPT_LISTINGS.filter((item) => item.category === category && !item.paused);

export const featuredListings = () => TPT_LISTINGS.filter((item) => item.featured && !item.paused);

export { TPT_STORE_URL };
