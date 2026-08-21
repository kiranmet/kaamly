import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Sign up",
};

export default function SignupPage() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col px-4 py-16 sm:px-6">
      <h1 className="font-heading text-3xl font-semibold tracking-tight">Create account</h1>
      <p className="mt-3 text-muted-foreground">
        Customer and professional registration arrives in Phase 2. You&apos;ll choose a role and
        set up your profile.
      </p>
      <Link href="/" className={cn(buttonVariants({ variant: "outline" }), "mt-8 w-fit")}>
        Back home
      </Link>
    </div>
  );
}
