/**
 * Shared TypeScript types for Kaamly.
 * Prefer Prisma-generated types where possible; extend here for DTOs.
 */

export type LeadPreview = {
  id: string;
  serviceName: string;
  city: string | null;
  area: string | null;
  state: string | null;
  summary: string | null;
  budgetLabel: string | null;
  preferredDate: Date | null;
  pricedCredits: number;
};

export type LeadContact = {
  contactName: string;
  contactPhone: string;
  contactEmail: string | null;
};
