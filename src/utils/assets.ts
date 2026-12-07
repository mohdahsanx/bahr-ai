export function publicUrl(relativePath: string): string {
  const cleanPath = relativePath.replace(/^\/+/, "");
  const base = import.meta.env.BASE_URL.endsWith("/")
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${cleanPath}`;
}
