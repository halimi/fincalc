import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeftIcon,
  CalculatorIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TrendingUpIcon,
  ZapIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { CompoundInterestCalculator } from "./calculator";

export const metadata: Metadata = {
  title: "Compound Interest Calculator | Fincalc",
  description:
    "Calculate compound interest, model regular contributions, and see how your savings or investments could grow over time with a clear yearly and monthly schedule.",
  openGraph: {
    title: "Compound Interest Calculator | Fincalc",
    description:
      "Free, private compound interest calculator. Project growth, compare contribution frequencies, and see interest over time.",
    type: "website",
  },
};

const highlights = [
  {
    icon: ZapIcon,
    title: "Instant projections",
    description: "Every change updates your results in real time.",
  },
  {
    icon: TrendingUpIcon,
    title: "Contribution modeling",
    description: "See how regular deposits accelerate growth.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Private by design",
    description: "Your figures stay in your browser.",
  },
];

export default function CompoundInterestCalculatorPage() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <CalculatorIcon className="size-4" />
            </span>
            <span className="text-base font-semibold tracking-tight">
              Fincalc
            </span>
          </Link>
          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 md:flex"
          >
            <Link
              href="/mortgage-repayments-calculator"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Mortgage
            </Link>
            <Link
              href="/compound-interest-calculator"
              className="text-sm font-medium text-foreground"
              aria-current="page"
            >
              Compound interest
            </Link>
            <Link
              href="/#faq"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              FAQ
            </Link>
          </nav>
          <Link
            href="/"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            Back to home
          </Link>
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        <section className="border-b border-border/60">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="flex max-w-3xl flex-col gap-5">
              <Link
                href="/"
                className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeftIcon className="size-4" />
                Calculators
              </Link>
              <Badge variant="outline" className="w-fit gap-1.5">
                <SparklesIcon data-icon="inline-start" />
                Compound interest calculator
              </Badge>
              <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                Compound interest calculator
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                See how your money could grow over time. Model an initial
                investment, regular contributions, and different compounding
                frequencies to understand the power of compounding.
              </p>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-1.5">
                  <ZapIcon className="size-4 text-primary" />
                  Real-time results
                </li>
                <li className="flex items-center gap-1.5">
                  <ShieldCheckIcon className="size-4 text-primary" />
                  Private by design
                </li>
                <li className="flex items-center gap-1.5">
                  <CalculatorIcon className="size-4 text-primary" />
                  No sign-up
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="border-b border-border/60 bg-muted/20">
          <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <CompoundInterestCalculator />
          </div>
        </section>

        <section className="border-b border-border/60">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid gap-4 sm:grid-cols-3">
              {highlights.map(({ icon: Icon, title, description }) => (
                <Card key={title} size="sm">
                  <CardContent className="flex items-start gap-3 pt-(--card-spacing)">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-4" />
                    </span>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium">{title}</span>
                      <span className="text-sm text-muted-foreground">
                        {description}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              This calculator provides estimates for planning purposes only and
              is not financial advice. Actual returns may vary based on market
              conditions, fees, taxes, and the timing of contributions. Confirm
              figures with your provider or adviser before making a decision.
            </p>
          </div>
        </section>
      </main>

      <footer className="mt-auto">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <CalculatorIcon className="size-4" />
              </span>
              <span className="text-base font-semibold tracking-tight">
                Fincalc
              </span>
            </Link>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <Link
                href="/"
                className="transition-colors hover:text-foreground"
              >
                Home
              </Link>
              <Link
                href="/mortgage-repayments-calculator"
                className="transition-colors hover:text-foreground"
              >
                Mortgage calculator
              </Link>
              <Link
                href="/compound-interest-calculator"
                className="transition-colors hover:text-foreground"
              >
                Compound interest
              </Link>
            </div>
          </div>
          <Separator />
          <p className="text-xs text-muted-foreground">
            © 2026 Fincalc. Estimates only, not financial advice.
          </p>
        </div>
      </footer>
    </div>
  );
}
