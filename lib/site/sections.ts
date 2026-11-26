// Site sections that are switched off without deleting them. A hidden section
// drops out of the header, footer, portal and sitemap, and its route 404s.
// Remove a path from this set to bring the section back.
const hiddenSectionPaths = new Set<string>(["/friends"]);

export function isSectionVisible(path: string): boolean {
  return !hiddenSectionPaths.has(path);
}
