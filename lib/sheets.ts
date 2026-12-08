// Small formatting helpers shared by the section headers.

export function pad2(n: number) {
  return String(n).padStart(2, '0')
}

// Journal posts are numbered oldest first so a post keeps its number when
// newer ones are added. Lists run newest first.
export function postNote(newestFirstIndex: number, total: number) {
  return `Note ${total - newestFirstIndex}`
}
