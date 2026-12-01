import { TRANSLATED } from "./langs";

// Канонічна адреса та hreflang для сторінки (path без префікса мови, напр. "/about" або "")
export function alternates(lang: string, path: string) {
  const languages: Record<string, string> = {};
  for (const l of TRANSLATED) languages[l] = `/${l}${path}`;
  languages["x-default"] = `/en${path}`;
  return { canonical: `/${lang}${path}`, languages };
}
