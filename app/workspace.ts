// Only local visitors should ever be directed to a loopback address.
export function workspaceOrigin(host: string | null, configured?: string) {
  if (configured?.trim()) {
    try {
      const url = new URL(configured.trim());
      if (url.protocol === "https:" && !url.username && !url.password && url.pathname === "/" && !url.search && !url.hash)
        return url.origin;
    } catch {
      return null;
    }
    return null;
  }
  const local = host?.match(/^(localhost|127\.0\.0\.1)(?::\d+)?$/i);
  return local ? "http://" + local[1] + ":3026" : null;
}
