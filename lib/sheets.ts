// Drawing-set numbering, shared by every page so the homepage, the index
// pages and the detail pages always agree. A section of the site is a
// sheet; each item in it is a numbered drawing on that sheet.

export const SHEETS = {
  cover: 'A-000',
  services: 'A-101',
  work: 'A-201',
  about: 'A-301',
  clients: 'A-401',
  journal: 'A-501',
  notFound: 'A-404',
} as const

export function pad2(n: number) {
  return String(n).padStart(2, '0')
}

// Services, in the order lib/services.ts lists them: A-101.1, A-101.2…
export function serviceSheet(index: number) {
  return `${SHEETS.services}.${index + 1}`
}

// Projects, in portfolio order: 201.1, 201.2…
export function projectDrg(index: number) {
  return `${SHEETS.work.replace('A-', '')}.${index + 1}`
}

// Posts are listed newest first but numbered oldest first, so a post keeps
// its number when newer ones are added: A-501.1 is the first post written.
export function postSheet(newestFirstIndex: number, total: number) {
  return `${SHEETS.journal}.${total - newestFirstIndex}`
}
