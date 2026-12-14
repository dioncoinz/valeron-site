import { interests, productForPath, publicPaths } from "./analytics-policy";
import type {} from "./analytics-browser";

const counted = new Set<string>();
const receiptPattern = /^[a-zA-Z0-9_-]{8,100}$/;

export async function trackEnquiry(receipt: string, interest?: string) {
  try {
    if (!window.valeronAnalyticsReady || !window.gtag || !receiptPattern.test(receipt) || !publicPaths.includes(location.pathname)) return;
    const sendOnce = () => {
      const key = `valeron.lead.v1.${receipt}`;
      if (counted.has(receipt)) return;
      try {
        if (localStorage.getItem(key)) return;
        localStorage.setItem(key, String(Date.now()));
        for (const k of Object.keys(localStorage)) {
          if (k.startsWith("valeron.lead.v1.") && Date.now() - Number(localStorage.getItem(k)) > 7 * 86400000) localStorage.removeItem(k);
        }
      } catch { /* Restricted storage: in-document dedupe still applies. */ }
      counted.add(receipt);
      const safeInterest = interest && interests.includes(interest) ? interest : undefined;
      window.gtag!("event", "generate_lead", {
        form_name: location.pathname === "/book-demo" ? "demo_request" : "contact_enquiry",
        page_path: location.pathname,
        product: safeInterest === "sap-maintenance-analytics" ? "metricz" : safeInterest ? "shunter" : productForPath(location.pathname),
        ...(safeInterest ? { solution_interest: safeInterest } : {}),
      });
    };
    if (navigator.locks) await navigator.locks.request(`valeron.lead.${receipt}`, sendOnce);
    else sendOnce();
  } catch { /* Analytics must never interrupt an accepted enquiry. */ }
}
