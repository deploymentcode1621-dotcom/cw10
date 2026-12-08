/**
 * Google Analytics 4 events. Active only when NEXT_PUBLIC_GA_ID is set (e.g. G-XXXXXXXXXX).
 * Never send names, phone numbers or health details to analytics — only the type of action.
 */
type Gtag = (...args: unknown[]) => void;

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export function track(event: string, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (gtag) gtag("event", event, params);
}
