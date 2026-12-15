import { measurementId, outboundProducts, productForPath, publicPaths, safeHomepagePlacement, safeShunterPlacement, safeShunterModule, safeNavigationUrl, safeReferrer, siteOrigin } from "./analytics-policy";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    valeronAnalyticsReady?: boolean;
    valeronAnalyticsInstalled?: boolean;
  }
}

export function installAnalytics() {
  if (location.origin !== siteOrigin || !publicPaths.includes(location.pathname) || window.valeronAnalyticsInstalled) return;
  window.valeronAnalyticsInstalled = true;
  window.dataLayer = window.dataLayer || [];
  // Google's command queue expects an Arguments object, not a plain array.
  // eslint-disable-next-line prefer-rest-params
  window.gtag = function () { window.dataLayer!.push(arguments); };
  // Enhanced history measurement ignores a page_location override. Clean unused
  // URL data before loading the tag, retaining Next state and supported anchors.
  const nativeReplace = history.replaceState.bind(history);
  const gaWindow = window as unknown as Record<string, unknown>;
  let privacySuspended = false;
  function eligible(path = location.pathname) {
    // Automatic history measurement can reuse a previous unknown URL as its
    // referrer. Once encountered, fail closed for this document, even on return.
    if (!publicPaths.includes(path)) privacySuspended = true;
    const active = !privacySuspended;
    gaWindow[`ga-disable-${measurementId}`] = !active;
    window.valeronAnalyticsReady = active;
    return active;
  }
  function cleanCurrent() {
    const clean = safeNavigationUrl(location.href);
    if (clean.href !== location.href) nativeReplace(history.state, "", clean.href);
    eligible(clean.pathname);
  }
  cleanCurrent();
  const wrapped = new WeakSet<History["pushState"]>();
  function protectHistory() {
    for (const method of ["pushState", "replaceState"] as const) {
      const original = history[method];
      if (wrapped.has(original)) continue;
      const guarded: History["pushState"] = function (data, unused, url) {
        if (url != null) {
          const target = new URL(String(url), location.href);
          if (target.origin === location.origin) {
            const clean = safeNavigationUrl(target.href);
            eligible(clean.pathname);
            return original.call(history, data, unused, clean.href);
          }
        }
        return original.call(history, data, unused, url);
      };
      wrapped.add(guarded);
      history[method] = guarded;
    }
  }
  protectHistory();
  window.addEventListener("popstate", cleanCurrent, true);
  window.addEventListener("hashchange", cleanCurrent, true);
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { page_referrer: safeReferrer(document.referrer) });
  const script = document.createElement("script");
  script.id = "valeron-google-tag";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  script.onload = protectHistory;
  document.head.appendChild(script);

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element) || !eligible()) return;
    const link = event.target.closest<HTMLAnchorElement>("a[href]");
    if (!link) return;
    const destination = new URL(link.href, location.href);
    const page_path = location.pathname;
    const homepagePlacement = safeHomepagePlacement(link.closest("[data-analytics-placement]")?.getAttribute("data-analytics-placement") ?? null, page_path);
    const shunterPlacement = safeShunterPlacement(link.closest("[data-analytics-placement]")?.getAttribute("data-analytics-placement") ?? null, page_path);
    const commercialModule = safeShunterModule(link.closest("[data-analytics-module]")?.getAttribute("data-analytics-module") ?? null, page_path);
    const moduleContext = commercialModule ? { module: commercialModule } : {};
    const placement = link.closest("header") ? (link.closest("details") ? "mobile_nav" : "header") : link.closest("footer") ? "footer" : homepagePlacement ?? shunterPlacement ?? "body";
    if (destination.origin === siteOrigin && destination.pathname === "/book-demo") {
      const interest = safeNavigationUrl(destination.href).searchParams.get("interest");
      const product = interest === "sap-maintenance-analytics" ? "metricz" : interest ? "shunter" : productForPath(page_path);
      window.gtag?.("event", "demo_cta_click", { page_path, product, placement, ...moduleContext, cta_id: "book_demo", destination_path: "/book-demo" });
    } else if (destination.origin === siteOrigin && publicPaths.includes(destination.pathname) && productForPath(destination.pathname) !== "valeron" && !link.closest("nav, footer")) {
      window.gtag?.("event", "product_cta_click", { page_path, product: productForPath(destination.pathname), placement, ...moduleContext, cta_id: "explore_product", destination_path: destination.pathname });
    } else if (outboundProducts[destination.origin]) {
      window.gtag?.("event", "outbound_product_click", { page_path, product: outboundProducts[destination.origin], placement, cta_id: "open_product", destination_host: destination.hostname });
    }
  });
  // form_start and page_view remain owned by existing enhanced measurement.
}
