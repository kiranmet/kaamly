/**
 * Brand & site config — change here to rebrand without hunting through UI.
 */
export const siteConfig = {
  name: "Kaamly",
  tagline: "Find the right professional for any job in India",
  description:
    "Kaamly connects people across India with verified local professionals. Post a requirement once — relevant pros compete for your lead.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  locale: "en-IN",
  currency: "INR",
  currencySymbol: "₹",
  phoneCountryCode: "+91",
  supportEmail: "support@kaamly.in",
} as const;

export type SiteConfig = typeof siteConfig;
