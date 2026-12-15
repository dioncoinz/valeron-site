export const measurementId = "G-SW6LXY29P7";
export const siteOrigin = "https://valeron.com.au";
const homepagePlacements = ["homepage_hero", "homepage_product", "homepage_value", "homepage_products", "homepage_final"] as const;

export function safeHomepagePlacement(value: string | null, path: string): string | undefined {
  return path === "/" && homepagePlacements.some(placement => placement === value) ? value! : undefined;
}
const shunterPlacements = ["shunter_hero", "shunter_adoption", "shunter_modules", "shunter_evidence", "shunter_solutions", "shunter_final"];
const shunterModules = ["projects", "assets-maintenance", "workforce", "inventory-logistics", "documents", "operations"];
export function safeShunterPlacement(value: string | null, path: string): string | undefined {
  return path === "/shunter" && value !== null && shunterPlacements.includes(value) ? value : undefined;
}
export function safeShunterModule(value: string | null, path: string): string | undefined {
  return path === "/shunter" && value !== null && shunterModules.includes(value) ? value : undefined;
}
export const publicPaths = ["/", "/shunter", "/metricz", "/solutions", "/industries", "/custom-solutions", "/about", "/book-demo", "/contact", "/solutions/mining-workforce-management", "/solutions/mining-shutdown-management", "/solutions/digital-prestart-fleet-management", "/solutions/contractor-mobilisation", "/solutions/mining-timesheet-labour-capture", "/solutions/tool-equipment-tracking", "/solutions/custom-mining-software"];
export const interests = ["mining-workforce-management", "mining-shutdown-management", "sap-maintenance-analytics", "shunter"];
export const campaignValues: Record<string, readonly string[]> = {
  utm_source: ["linkedin"],
  utm_medium: ["dm", "organic_social", "profile"],
  utm_campaign: ["shunter_assets", "shunter_workforce", "shunter_operations", "shunter_platform", "metricz", "valeron_brand"],
  // Register nonpersonal creative identifiers before publishing campaign links.
  utm_content: ["workforce_overview_v1", "assets_overview_v1", "operations_overview_v1", "platform_overview_v1", "metricz_overview_v1", "brand_overview_v1", "profile_header", "baseline_audit"],
};
const anchors = ["platform", "adoption", "analysis-workflow", "workflow", "requirement", "matching", "responses", "mobilisation", "assignments", "resources", "reporting", "capabilities", "planning-readiness", "scope-control", "workforce", "scheduling", "execution"];

export function safeSearch(input: URLSearchParams): URLSearchParams {
  const result = new URLSearchParams();
  for (const [key, allowed] of Object.entries({ ...campaignValues, interest: interests })) {
    const values = input.getAll(key);
    if (values.length === 1 && allowed.includes(values[0])) result.set(key, values[0]);
  }
  return result;
}

export function safeNavigationUrl(value: string, base = siteOrigin): URL {
  const url = new URL(value, base);
  url.search = safeSearch(url.searchParams).toString();
  if (!anchors.includes(url.hash.slice(1))) url.hash = "";
  return url;
}

export function safeReferrer(value: string): string {
  try {
    const url = new URL(value);
    if (url.origin === siteOrigin) return publicPaths.includes(url.pathname) ? siteOrigin + url.pathname : "";
    if (["www.google.com", "www.google.com.au", "www.bing.com", "www.linkedin.com", "linkedin.com", "lnkd.in"].includes(url.hostname)) return url.origin + "/";
  } catch { /* Empty or malformed referrer. */ }
  return "";
}

export function productForPath(path: string): string {
  if (path === "/metricz") return "metricz";
  if (path === "/shunter" || /\/mining-(workforce|shutdown)-management$/.test(path)) return "shunter";
  const products: Record<string, string> = { "/solutions/digital-prestart-fleet-management": "inspectz", "/solutions/contractor-mobilisation": "requestz", "/solutions/mining-timesheet-labour-capture": "timesheetz", "/solutions/tool-equipment-tracking": "logz", "/solutions/custom-mining-software": "custom", "/custom-solutions": "custom" };
  return products[path] ?? "valeron";
}

// Empty until an actual external application CTA and origin are approved.
export const outboundProducts: Record<string, string> = {};
