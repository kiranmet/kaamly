import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Log in",
};

export default function LoginPage() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col px-4 py-16 sm:px-6">
      <h1 className="font-heading text-3xl font-semibold tracking-tight">Log in</h1>
      <p className="mt-3 text-muted-foreground">
        Authentication ships in Phase 2. Routes and role guards will protect customer,
        professional, and admin areas.
      </p>
      <Link href="/" className={cn(buttonVariants({ variant: "outline" }), "mt-8 w-fit")}>
        Back home
      </Link>
    </div>
  );
}
