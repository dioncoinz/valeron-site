import AnalyticsRuntime from "@/components/AnalyticsRuntime";

export default function GoogleAnalytics() {
  // Production-mode builds also run on previews; NODE_ENV is insufficient.
  if (process.env.VERCEL_ENV !== "production") return null;
  return <AnalyticsRuntime />;
}
