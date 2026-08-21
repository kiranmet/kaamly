import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="font-heading text-3xl font-semibold tracking-tight">Services</h1>
      <p className="mt-3 max-w-lg text-muted-foreground">
        Service catalog arrives in Phase 3. Categories, dynamic questions, and search will live
        here.
      </p>
    </div>
  );
}
