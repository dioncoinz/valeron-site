"use client";
import { useEffect } from "react";
import { installAnalytics } from "@/lib/analytics-browser";

export default function AnalyticsRuntime() {
  useEffect(() => { installAnalytics(); }, []);
  return null;
}
