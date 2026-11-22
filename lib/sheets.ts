import portfolioData from '../data/portfolio.json'

// Drawing-set numbering for the whole site. Every page is a sheet in one
// set, and every number is worked out here from the content itself, so
// nothing is typed by hand in the CMS.
//
//   G   General: sheets that cover the whole set
//   ED  Exterior design: architecture, facades, curb appeal, landscaping
//   ID  Interior design: interiors and furniture
//   VZ  Visualisation: renders and animation
//   CN  Construction: project delivery, site supervision, procurement
//   DV  Development: real estate and development consultancy
//
// A discipline's 000 sheet is its service page (ED-000); its projects are
// numbered from 101 (ED-101, ED-102…) in portfolio order.

export const SHEETS = {
  cover: 'G-001',
  about: 'G-002',
  services: 'G-003',
  work: 'G-004',
  journal: 'G-005',
  clients: 'G-006',
  notFound: 'G-404',
} as const

export type Discipline = 'ED' | 'ID' | 'VZ' | 'CN' | 'DV'

export function pad2(n: number) {
  return String(n).padStart(2, '0')
}

// A detail on a sheet, written the way drawings reference one: "1 / G-002".
export function detail(n: number, sheet: string) {
  return `${n} / ${sheet}`
}

// A project's discipline comes from keywords in its CMS category. The
// checks run in order, so "Architectural Design and Visualization" counts
// as design, while "Architectural Visualization" alone counts as a render.
export function projectDiscipline(category = ''): Discipline {
  const c = category.toLowerCase()
  if (/interior|furniture/.test(c)) return 'ID'
  if (/construct|delivery|supervis/.test(c)) return 'CN'
  if (/design|fa[cç]ade|curb|landscap/.test(c)) return 'ED'
  if (/consult|development|real estate/.test(c)) return 'DV'
  return 'VZ'
}

// Each project's sheet, numbered from 101 within its discipline in
// portfolio order. New projects are added at the end of the list in the
// CMS, so they take the next number and existing numbers stay put.
const projectSheets = (() => {
  const counts: Record<string, number> = {}
  const sheets = new Map<string, string>()
  for (const project of portfolioData.projects as { slug: string; category?: string }[]) {
    const code = projectDiscipline(project.category)
    counts[code] = (counts[code] ?? 100) + 1
    sheets.set(project.slug, `${code}-${counts[code]}`)
  }
  return sheets
})()

export function projectSheet(slug: string) {
  return projectSheets.get(slug) ?? 'VZ-100'
}

// Each service is the 000 (scope) sheet of its discipline.
const serviceDisciplines: Record<string, Discipline> = {
  'architectural-design': 'ED',
  'interior-design': 'ID',
  '3d-visualisation': 'VZ',
  'project-delivery': 'CN',
  'real-estate-development-consultancy': 'DV',
}

export function serviceSheet(slug: string, title = '') {
  const code = serviceDisciplines[slug] ?? projectDiscipline(title)
  return `${code}-000`
}

// Journal posts are the set's notes, numbered oldest first so a post keeps
// its number when newer ones are added. Lists run newest first.
export function postNote(newestFirstIndex: number, total: number) {
  return `Note ${total - newestFirstIndex}`
}
