export const socialPath = "/social/";

export const isSocialPath = (path: string) => path === socialPath || path === "/social";

export function socialRedirect(path: string, search: string) {
  return path === "/social" || path === "/social/index.html" ? socialPath + search : null;
}
