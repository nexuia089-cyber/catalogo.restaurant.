import versions from "./asset-versions.json";

/** Añade ?v=<huella del archivo> a una URL de public/ para que nunca se sirva una versión vieja de caché. */
export function versioned(url: string): string {
  const v = (versions as Record<string, string>)[url];
  return v ? `${url}?v=${v}` : url;
}
