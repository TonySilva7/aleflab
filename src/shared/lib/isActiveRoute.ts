/** The sections of the site, as the pages that belong to each menu item. */
const SECTIONS: Readonly<Record<string, readonly string[]>> = {
  "/": ["/modulos", "/leitura"],
};

/**
 * Whether the menu item `href` is the one of the page `pathname`. A page belongs to an item when its
 * path starts with the path of the item; the trail ("/") also owns the pages of the modules and of
 * the readings, which are reached from it.
 */
export function isActiveRoute(href: string, pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (href === "/")
    return (
      path === "/" ||
      (SECTIONS["/"] ?? []).some((prefix) => path === prefix || path.startsWith(`${prefix}/`))
    );
  return path === href || path.startsWith(`${href}/`);
}
