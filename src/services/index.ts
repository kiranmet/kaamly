/**
 * Domain service stubs — implemented in later phases.
 * Keep signatures stable so UI and actions can depend on them early.
 */

export async function matchProfessionalsForLead(_leadId: string): Promise<void> {
  throw new Error("matchProfessionalsForLead not implemented — Phase 6");
}

export async function calculateLeadPrice(_leadId: string): Promise<number> {
  throw new Error("calculateLeadPrice not implemented — Phase 7");
}

export async function unlockLead(_params: {
  leadId: string;
  professionalId: string;
}): Promise<void> {
  throw new Error("unlockLead not implemented — Phase 8");
}
