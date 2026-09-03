export function publicMediaPath(path: string | undefined) {
  if (!path) return ''
  return path.startsWith('/') ? path : `/${path}`
}
