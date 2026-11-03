import { getCollection } from "astro:content";

export const LANGS = [
  { code: "en", label: "English", collection: "docs", prefix: "" },
  { code: "ru", label: "Русский", collection: "ru", prefix: "/ru" },
  { code: "be", label: "Беларуская", collection: "be", prefix: "/be" },
] as const;

export type Lang = (typeof LANGS)[number];

export function langOf(collection?: string): Lang {
  return LANGS.find((l) => l.collection === collection) ?? LANGS[0];
}

export function pathFor(lang: Lang, id: string): string {
  const slug = id === "index" ? "" : id.replace(/\/index$/, "");
  return `${lang.prefix}/${slug}${slug ? "/" : ""}`;
}

/** Languages in which the page `id` exists, with their URLs. */
export async function alternates(id: string) {
  const out: { lang: Lang; href: string }[] = [];
  for (const lang of LANGS) {
    const entries = await getCollection(lang.collection as "docs");
    if (entries.some((e) => e.id === id)) out.push({ lang, href: pathFor(lang, id) });
  }
  return out;
}

/** Keep only the current language's part of the shared sidebar tree. */
export function sidebarFor(lang: Lang) {
  const labelOf = (l: Lang) => l.label;
  return ({ tree }: { tree: any[] }) => {
    const other = LANGS.filter((l) => l.code !== "en").map(labelOf);
    if (lang.code === "en") return tree.filter((i) => !other.includes(i.label));
    const group = tree.find((i) => i.label === lang.label);
    return group ? (group.children ?? []) : [];
  };
}

export const UI: Record<string, { docs: string; api: string; home: string }> = {
  en: { docs: "Docs", api: "API reference", home: "Home" },
  ru: { docs: "Документация", api: "API (англ.)", home: "Главная" },
  be: { docs: "Дакументацыя", api: "API (англ.)", home: "Галоўная" },
};

/** Drop the language-group crumb ("Русский") and localise "Home". */
export function crumbsFor(lang: Lang, crumbs: any[]) {
  return crumbs
    .filter((c, i) => i === 0 || c.label !== lang.label)
    .map((c, i) => (i === 0 ? { ...c, label: UI[lang.code].home, href: lang.prefix + "/" } : c));
}

const NAV_LABELS: Record<string, Record<string, string>> = {
  en: { riders: "Riders", organizers: "Organizers", regions: "Regions", concepts: "Concepts", faq: "FAQ", api: "API" },
  ru: { riders: "Райдерам", organizers: "Организаторам", regions: "Регионам", concepts: "Понятия", faq: "FAQ", api: "API" },
  be: { riders: "Райдэрам", organizers: "Арганізатарам", regions: "Рэгіёнам", concepts: "Паняцці", faq: "FAQ", api: "API" },
};
const NAV_KEYS = ["riders", "organizers", "regions", "concepts", "faq", "api"] as const;

/** Top-menu links: a section lands on its translated index when one exists, else on the English one. */
export async function navFor(lang: Lang, currentPath: string) {
  const entries = lang.code === "en" ? [] : await getCollection(lang.collection as "docs");
  const ids = new Set(entries.map((e) => e.id));
  return NAV_KEYS.map((key) => {
    const english = key === "api" ? "/api/" : `/${key}/`;
    const translated = ids.has(`${key}/index`) || ids.has(key);
    const href = key === "api" || !translated ? english : `${lang.prefix}/${key}/`;
    const section = href.replace(/^\/(ru|be)\//, "/");
    const path = currentPath.replace(/^\/(ru|be)(\/|$)/, "/");
    return { label: NAV_LABELS[lang.code][key], href, isActive: path.startsWith(section) };
  });
}
