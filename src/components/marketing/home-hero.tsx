import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, Wallet } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const exampleServices = [
  "Home Tutor",
  "Photographer",
  "Electrician",
  "AC Repair",
  "Personal Trainer",
  "Web Developer",
  "Interior Designer",
  "CA / Accountant",
];

export function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_oklch(0.92_0.04_175)_0%,_transparent_55%),radial-gradient(ellipse_at_bottom_right,_oklch(0.93_0.05_85)_0%,_transparent_45%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,oklch(0.75_0.02_175/0.12)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.75_0.02_175/0.12)_1px,transparent_1px)] [background-size:48px_48px]"
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          {siteConfig.name}
        </p>
        <h1 className="mt-5 max-w-2xl text-2xl font-medium leading-snug text-foreground/90 sm:text-3xl">
          What do you need help with?
        </h1>
        <p className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
          Tell us once. We match relevant professionals near you. You stay free — pros pay to
          unlock your contact.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="/services"
            className={cn(buttonVariants({ size: "lg" }), "h-12 gap-2 px-6 text-base")}
          >
            Find a professional
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/signup"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 px-6 text-base")}
          >
            I provide services
          </Link>
        </div>

        <ul className="mt-10 flex flex-wrap gap-2">
          {exampleServices.map((service) => (
            <li key={service}>
              <Link
                href="/services"
                className="inline-flex rounded-md border border-border/80 bg-background/70 px-3 py-1.5 text-sm text-foreground/80 transition hover:border-primary/40 hover:text-foreground"
              >
                {service}
              </Link>
            </li>
          ))}
        </ul>

        <dl className="mt-14 grid max-w-3xl gap-6 sm:grid-cols-3">
          <div className="flex gap-3">
            <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div>
              <dt className="text-sm font-medium text-foreground">India-first</dt>
              <dd className="mt-1 text-sm text-muted-foreground">State, city, area & PIN</dd>
            </div>
          </div>
          <div className="flex gap-3">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div>
              <dt className="text-sm font-medium text-foreground">Private contact</dt>
              <dd className="mt-1 text-sm text-muted-foreground">Phone stays locked until unlock</dd>
            </div>
          </div>
          <div className="flex gap-3">
            <Wallet className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div>
              <dt className="text-sm font-medium text-foreground">Pay with credits</dt>
              <dd className="mt-1 text-sm text-muted-foreground">Pros buy leads in ₹ packages</dd>
            </div>
          </div>
        </dl>
      </div>
    </section>
  );
}
