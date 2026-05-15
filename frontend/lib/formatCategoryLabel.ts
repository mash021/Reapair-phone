/**
 * Turn API category slugs (e.g. screen_repair) into short readable labels.
 */
export function formatCategoryLabel(category: string | undefined | null): string {
  if (!category || category.trim() === "" || category === "General") {
    return "";
  }
  return category
    .split(/[_\s-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}
