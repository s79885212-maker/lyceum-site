// Joylar: { "": [yuqori menyudagi boʻlimlar], <boʻlim kaliti>: [uning ichidagilar] } — tahrirlanayotgan boʻlimning oʻzisiz
import { buildMenu, buildTexts } from "@/lib/content";

export function menuPlaces(overrides, self) {
  const { menu } = buildTexts("uz", overrides);
  const list = (items) => items.filter((x) => x.key !== self).map((x) => ({ key: x.key, label: menu[x.key] }));
  const tree = buildMenu(overrides).filter((m) => !m.hidden);
  return { "": list(tree), ...Object.fromEntries(tree.filter((m) => m.slug && m.key !== self).map((m) => [m.key, list(m.submenu)])) };
}
