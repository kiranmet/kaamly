import { siteConfig } from "@/config/site";

/** Amounts are stored in paise (1 INR = 100 paise). */
export function paiseToRupees(paise: number): number {
  return paise / 100;
}

export function rupeesToPaise(rupees: number): number {
  return Math.round(rupees * 100);
}

export function formatInr(paise: number): string {
  const rupees = paiseToRupees(paise);
  return new Intl.NumberFormat(siteConfig.locale, {
    style: "currency",
    currency: siteConfig.currency,
    maximumFractionDigits: rupees % 1 === 0 ? 0 : 2,
  }).format(rupees);
}

export function formatCredits(credits: number): string {
  return `${new Intl.NumberFormat(siteConfig.locale).format(credits)} credit${credits === 1 ? "" : "s"}`;
}
