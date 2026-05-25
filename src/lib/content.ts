import categories from "../data/categories.json";
import rankings from "../data/rankings.json";
import sites from "../data/sites.json";
import type { Category, Ranking, Site } from "../types";

export const allCategories = (categories as Category[]).slice().sort((a, b) => a.id - b.id);
export const allSites = (sites as Site[]).slice().sort((a, b) => b.id - a.id);
export const allRankings = (rankings as Ranking[]).slice().sort((a, b) => a.order - b.order);

export function getCategory(slug: string) {
  return allCategories.find((category) => category.slug === slug);
}

export function getSite(slug: string) {
  return allSites.find((site) => site.slug === slug);
}

export function getSitesByCategory(slug: string) {
  return allSites.filter((site) => site.category.includes(slug));
}

export function getCategoriesForSite(site: Site) {
  return site.category.map((slug) => getCategory(slug)).filter((item): item is Category => item !== undefined);
}

export function getHomeCategories() {
  return allCategories.filter((category) => category.showOnHome);
}

export function getAllTags() {
  const tagCounts = new Map<string, number>();

  for (const site of allSites) {
    for (const tag of site.tags) {
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
    }
  }

  return Array.from(tagCounts, ([name, count]) => ({ name, count })).sort((a, b) =>
    a.name.localeCompare(b.name, "zh-CN"),
  );
}

export function getSitesByTag(tag: string) {
  return allSites.filter((site) => site.tags.includes(tag));
}

export function getFeaturedSites() {
  return allSites.filter((site) => site.featured);
}

export function getFeaturedRankingsWithSites() {
  return allRankings
    .filter((ranking) => ranking.featured)
    .map((ranking) => getRankingWithSites(ranking.slug))
    .filter((ranking) => ranking !== undefined);
}

export function getRankingsWithSites() {
  return allRankings.map((ranking) => getRankingWithSites(ranking.slug)).filter((ranking) => ranking !== undefined);
}

export function getRankingWithSites(slug: string) {
  const ranking = allRankings.find((item) => item.slug === slug);
  if (!ranking) return undefined;

  return {
    ...ranking,
    items: ranking.items
      .slice()
      .sort((a, b) => a.rank - b.rank)
      .map((item) => ({
        ...item,
        siteInfo: getSite(item.site),
      })),
  };
}
