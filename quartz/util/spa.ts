const standaloneBetaRoots = ["/beta/Funcs", "/beta/practice"]

export function requiresFullDocumentNavigation(url: URL): boolean {
  return standaloneBetaRoots.some(
    (root) => url.pathname === root || url.pathname.startsWith(`${root}/`),
  )
}
