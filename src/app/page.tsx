import {
  ArrowRightIcon,
  BadgeCheckIcon,
  CalculatorIcon,
  CalendarClockIcon,
  ChartLineIcon,
  CheckIcon,
  CircleDollarSignIcon,
  GiftIcon,
  HomeIcon,
  LineChartIcon,
  ListChecksIcon,
  PercentIcon,
  PieChartIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TrendingUpIcon,
  WalletIcon,
  ZapIcon,
} from "lucide-react";
import { cn } from "cn";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress, ProgressLabel } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const stats = [
  {
    icon: BadgeCheckIcon,
    title: "No account needed",
    description: "Start calculating instantly",
  },
  {
    icon: ShieldCheckIcon,
    title: "Private by design",
    description: "Your data stays in your browser",
  },
  {
    icon: ZapIcon,
    title: "Real-time results",
    description: "Every input updates instantly",
  },
  {
    icon: GiftIcon,
    title: "Free forever",
    description: "No trials, accounts, or paywalls",
  },
];

const mortgageFeatureList = [
  "Monthly repayment breakdown",
  "Principal vs. interest split",
  "Extra repayment scenarios",
  "Full amortization schedule",
];

const compoundFeatureList = [
  "Initial balance and deposits",
  "Monthly, quarterly, or annual compounding",
  "Principal vs. interest growth",
  "Projections up to 40 years",
];

const mortgagePoints = [
  {
    icon: CalendarClockIcon,
    title: "Know your payoff date",
    description:
      "See how extra repayments shorten your loan and reduce the interest you pay.",
  },
  {
    icon: PercentIcon,
    title: "Compare rate scenarios",
    description:
      "Understand how a small change in your interest rate moves your monthly cost.",
  },
  {
    icon: PieChartIcon,
    title: "Split principal and interest",
    description:
      "See how much of each payment reduces your balance — and how much goes to interest.",
  },
  {
    icon: LineChartIcon,
    title: "Follow the full schedule",
    description:
      "Watch your balance fall year by year with a clear, exportable amortization view.",
  },
];

const compoundPoints = [
  {
    icon: CircleDollarSignIcon,
    title: "Start from anywhere",
    description:
      "Begin with a lump sum or from zero, then see what each contribution becomes.",
  },
  {
    icon: WalletIcon,
    title: "Model regular deposits",
    description:
      "Add weekly, fortnightly, monthly, or annual contributions to match your habits.",
  },
  {
    icon: PercentIcon,
    title: "Set your rate and frequency",
    description:
      "Compare monthly, quarterly, or annual compounding with a single toggle.",
  },
  {
    icon: TrendingUpIcon,
    title: "See the compounding effect",
    description:
      "Break down exactly how much comes from your contributions and how much from interest.",
  },
];

const benefits = [
  {
    icon: ZapIcon,
    title: "Instant answers",
    description:
      "Every result recalculates as you type. No submit button, no waiting.",
  },
  {
    icon: ListChecksIcon,
    title: "Plain-language breakdowns",
    description:
      "The numbers that matter, explained without the finance jargon.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Private by default",
    description:
      "Calculations run in your browser. Your figures are never uploaded or stored.",
  },
  {
    icon: GiftIcon,
    title: "Free, forever",
    description:
      "Every calculator and every scenario, with no subscription in sight.",
  },
];

const amortization = [
  { year: "1", payment: "$33,060", interest: "$27,700", balance: "$443,200" },
  { year: "5", payment: "$33,060", interest: "$25,800", balance: "$419,800" },
  { year: "10", payment: "$33,060", interest: "$22,300", balance: "$378,800" },
  { year: "20", payment: "$33,060", interest: "$14,500", balance: "$246,600" },
  { year: "30", payment: "$33,060", interest: "$3,700", balance: "$0" },
];

const growthBars = [10, 16, 23, 31, 40, 51, 63, 76, 90, 100];

const faqs = [
  {
    question: "What can I calculate with Fincalc?",
    answer:
      "Fincalc has two focused tools: a mortgage repayment calculator for home loans and a compound interest calculator for savings and investments. Each one is built to answer the questions behind the number, not just produce another figure.",
  },
  {
    question: "How accurate are the results?",
    answer:
      "Fincalc uses standard amortization and compound interest formulas. Results are estimates for planning purposes — your lender or provider may apply fees, taxes, or different rates. Always confirm final figures with them before making a decision.",
  },
  {
    question: "Do you store my financial data?",
    answer:
      "No. Calculations run locally in your browser. Fincalc does not require an account, and the figures you enter are never uploaded, stored, or shared.",
  },
  {
    question: "Can I model extra mortgage repayments?",
    answer:
      "Yes. Adjust the loan term, interest rate, and extra repayments to see how much interest you could save and how much sooner you could be debt-free.",
  },
  {
    question:
      "Does the compound interest calculator support regular contributions?",
    answer:
      "Yes. Add an initial balance and weekly, fortnightly, monthly, or annual contributions, then choose your compounding frequency to see how the balance grows over time.",
  },
  {
    question: "Is Fincalc really free?",
    answer:
      "Yes. Every feature is free to use, with no subscriptions, trials, or paywalls. There is nothing to sign up for.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <CalculatorIcon className="size-4" />
            </span>
            <span className="text-base font-semibold tracking-tight">
              Fincalc
            </span>
          </a>
          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 md:flex"
          >
            <a
              href="#features"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Why Fincalc
            </a>
            <a
              href="#faq"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              FAQ
            </a>
          </nav>
          <a
            href="/mortgage-repayments-calculator"
            className={buttonVariants({ size: "sm" })}
          >
            Open calculators
            <ArrowRightIcon data-icon="inline-end" />
          </a>
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        <section className="relative overflow-hidden border-b border-border/60">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-muted/60 via-background to-background"
          />
          <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-8 lg:py-28">
            <div className="flex flex-col items-start gap-6">
              <Badge variant="outline" className="gap-1.5">
                <SparklesIcon data-icon="inline-start" />
                Two calculators, one clear picture
              </Badge>
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                Financial clarity, before you commit.
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
                Fincalc turns complex mortgage and compound interest math into
                clear, instant answers — so every decision starts with
                confidence, not guesswork.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="/mortgage-repayments-calculator"
                  className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}
                >
                  Explore the calculators
                  <ArrowRightIcon data-icon="inline-end" />
                </a>
                <a
                  href="#how-it-works"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-11 px-5",
                  )}
                >
                  See how it works
                </a>
              </div>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-1.5">
                  <CheckIcon className="size-4 text-primary" />
                  Free forever
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckIcon className="size-4 text-primary" />
                  No sign-up
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckIcon className="size-4 text-primary" />
                  Private by design
                </li>
              </ul>
            </div>

            <Card className="w-full justify-self-center shadow-sm lg:justify-self-end">
              <CardHeader className="border-b">
                <CardTitle className="flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-md bg-muted text-foreground">
                    <ChartLineIcon className="size-4" />
                  </span>
                  Calculator preview
                </CardTitle>
                <CardDescription>
                  Sample figures. Switch tools to compare.
                </CardDescription>
                <CardAction>
                  <Badge variant="secondary">Illustrative</Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="pt-4">
                <Tabs defaultValue="mortgage" className="gap-4">
                  <TabsList className="w-full">
                    <TabsTrigger value="mortgage">
                      <HomeIcon data-icon="inline-start" />
                      Mortgage
                    </TabsTrigger>
                    <TabsTrigger value="compound">
                      <TrendingUpIcon data-icon="inline-start" />
                      Compound
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="mortgage" className="flex flex-col gap-4">
                    <div className="flex items-end justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                          Monthly repayment
                        </span>
                        <span className="text-3xl font-semibold tracking-tight tabular-nums">
                          $2,755
                        </span>
                      </div>
                      <Badge variant="outline">30-yr fixed</Badge>
                    </div>
                    <Separator />
                    <dl className="grid grid-cols-3 gap-3 text-sm">
                      <div className="flex flex-col gap-1">
                        <dt className="text-xs text-muted-foreground">Loan</dt>
                        <dd className="font-medium tabular-nums">$450,000</dd>
                      </div>
                      <div className="flex flex-col gap-1">
                        <dt className="text-xs text-muted-foreground">Rate</dt>
                        <dd className="font-medium tabular-nums">6.2%</dd>
                      </div>
                      <div className="flex flex-col gap-1">
                        <dt className="text-xs text-muted-foreground">Term</dt>
                        <dd className="font-medium tabular-nums">30 years</dd>
                      </div>
                    </dl>
                    <div className="flex flex-col gap-3">
                      <Progress
                        value={45}
                        aria-label="Principal share of total payments"
                        className="gap-2"
                      >
                        <ProgressLabel>Principal</ProgressLabel>
                        <span className="ml-auto text-sm text-muted-foreground tabular-nums">
                          45%
                        </span>
                      </Progress>
                      <Progress
                        value={55}
                        aria-label="Interest share of total payments"
                        className="gap-2"
                      >
                        <ProgressLabel>Interest</ProgressLabel>
                        <span className="ml-auto text-sm text-muted-foreground tabular-nums">
                          55%
                        </span>
                      </Progress>
                    </div>
                  </TabsContent>

                  <TabsContent value="compound" className="flex flex-col gap-4">
                    <div className="flex items-end justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                          Projected balance
                        </span>
                        <span className="text-3xl font-semibold tracking-tight tabular-nums">
                          $609,966
                        </span>
                      </div>
                      <Badge variant="outline">30 years</Badge>
                    </div>
                    <div aria-hidden className="flex h-20 items-end gap-1.5">
                      {growthBars.map((height) => (
                        <div
                          key={height}
                          className="flex-1 rounded-t-sm bg-gradient-to-t from-primary/20 to-primary/80"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                    <dl className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex flex-col gap-1">
                        <dt className="text-xs text-muted-foreground">
                          Contributions
                        </dt>
                        <dd className="font-medium tabular-nums">$180,000</dd>
                      </div>
                      <div className="flex flex-col gap-1">
                        <dt className="text-xs text-muted-foreground">
                          Interest earned
                        </dt>
                        <dd className="font-medium tabular-nums">$429,966</dd>
                      </div>
                    </dl>
                    <Progress
                      value={70}
                      aria-label="Interest share of projected balance"
                      className="gap-2"
                    >
                      <ProgressLabel>Interest share</ProgressLabel>
                      <span className="ml-auto text-sm text-muted-foreground tabular-nums">
                        70%
                      </span>
                    </Progress>
                  </TabsContent>
                </Tabs>
              </CardContent>
              <CardFooter className="text-xs text-muted-foreground">
                Estimates only — your figures never leave your browser.
              </CardFooter>
            </Card>
          </div>
        </section>

        <section className="border-b border-border/60">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:grid-cols-4 sm:px-6 lg:px-8">
            {stats.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-primary">
                  <Icon className="size-4" />
                </span>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{title}</span>
                  <span className="text-xs text-muted-foreground">
                    {description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="features"
          className="scroll-mt-20 border-b border-border/60"
        >
          <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex max-w-2xl flex-col gap-3">
              <Badge variant="outline" className="w-fit">
                The calculators
              </Badge>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Two focused tools for the numbers that matter.
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Whether you are buying a home or building a nest egg, Fincalc
                gives you the full picture — not just a single output.
              </p>
            </div>

            <div
              id="calculators"
              className="mt-10 grid scroll-mt-24 gap-6 lg:grid-cols-2"
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <HomeIcon className="size-4" />
                    </span>
                    Mortgage repayment calculator
                  </CardTitle>
                  <CardDescription>
                    Understand the real cost of a home loan before you sign —
                    monthly repayments, interest, and payoff.
                  </CardDescription>
                  <CardAction>
                    <Badge variant="secondary">Home loans</Badge>
                  </CardAction>
                </CardHeader>
                <CardContent className="flex flex-col gap-5">
                  <ul className="flex flex-col gap-2.5">
                    {mortgageFeatureList.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm"
                      >
                        <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-lg bg-muted/60 p-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Example repayment</span>
                      <span>30-yr fixed</span>
                    </div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-2xl font-semibold tracking-tight tabular-nums">
                        $2,755
                      </span>
                      <span className="text-sm text-muted-foreground">
                        / month
                      </span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="justify-between">
                  <a
                    href="/mortgage-repayments-calculator"
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                    })}
                  >
                    Open calculator
                    <ArrowRightIcon data-icon="inline-end" />
                  </a>
                  <span className="text-xs text-muted-foreground">
                    $450,000 · 6.2%
                  </span>
                </CardFooter>
              </Card>

              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <TrendingUpIcon className="size-4" />
                    </span>
                    Compound interest calculator
                  </CardTitle>
                  <CardDescription>
                    Watch your savings snowball — model contributions, rates,
                    and time to see the power of compounding.
                  </CardDescription>
                  <CardAction>
                    <Badge variant="secondary">Savings</Badge>
                  </CardAction>
                </CardHeader>
                <CardContent className="flex flex-col gap-5">
                  <ul className="flex flex-col gap-2.5">
                    {compoundFeatureList.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm"
                      >
                        <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-lg bg-muted/60 p-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Projected balance</span>
                      <span>30 years</span>
                    </div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-2xl font-semibold tracking-tight tabular-nums">
                        $609,966
                      </span>
                      <span className="text-sm text-muted-foreground">
                        at 7%
                      </span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="justify-between">
                  <a
                    href="/compound-interest-calculator"
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                    })}
                  >
                    Open calculator
                    <ArrowRightIcon data-icon="inline-end" />
                  </a>
                  <span className="text-xs text-muted-foreground">
                    $500 / month
                  </span>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        <section
          id="mortgage"
          className="scroll-mt-20 border-b border-border/60 bg-muted/30"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
            <div className="flex flex-col items-start gap-5">
              <Badge variant="outline" className="w-fit bg-background">
                Mortgage repayments
              </Badge>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                See where every payment goes.
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                A mortgage is more than a monthly bill. Fincalc shows the
                principal, the interest, and the date you finally own your home
                — so you can compare offers and plan ahead with confidence.
              </p>
              <ul className="flex flex-col gap-4">
                {mortgagePoints.map(({ icon: Icon, title, description }) => (
                  <li key={title} className="flex gap-3">
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-background text-primary ring-1 ring-foreground/10">
                      <Icon className="size-4" />
                    </span>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium">{title}</span>
                      <span className="text-sm leading-relaxed text-muted-foreground">
                        {description}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <a
                href="/mortgage-repayments-calculator"
                className={cn(buttonVariants(), "h-9 px-4")}
              >
                Open mortgage calculator
                <ArrowRightIcon data-icon="inline-end" />
              </a>
            </div>

            <Card className="w-full">
              <CardHeader>
                <CardTitle>Amortization schedule</CardTitle>
                <CardDescription>
                  How your balance falls over the life of the loan.
                </CardDescription>
                <CardAction>
                  <Badge variant="outline">$450k · 6.2%</Badge>
                </CardAction>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Year</TableHead>
                      <TableHead className="text-right">Payment</TableHead>
                      <TableHead className="text-right">Interest</TableHead>
                      <TableHead className="text-right">Balance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {amortization.map((row) => (
                      <TableRow key={row.year}>
                        <TableCell className="font-medium">
                          {row.year}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {row.payment}
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground tabular-nums">
                          {row.interest}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {row.balance}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                  <TableCaption>
                    Illustrative only. Your rate, fees, and term will vary.
                  </TableCaption>
                </Table>
              </CardContent>
              <CardFooter>
                <div className="flex w-full items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Total interest paid
                  </span>
                  <span className="font-semibold tabular-nums">$541,800</span>
                </div>
              </CardFooter>
            </Card>
          </div>
        </section>

        <section
          id="compound"
          className="scroll-mt-20 border-b border-border/60"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
            <Card className="order-2 w-full lg:order-1">
              <CardHeader>
                <CardTitle>Growth projection</CardTitle>
                <CardDescription>
                  $500 monthly at 7% for 30 years.
                </CardDescription>
                <CardAction>
                  <Badge variant="outline">30 years</Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    Projected balance
                  </span>
                  <span className="text-3xl font-semibold tracking-tight tabular-nums">
                    $609,966
                  </span>
                </div>
                <div aria-hidden className="flex h-28 items-end gap-1.5">
                  {growthBars.map((height) => (
                    <div
                      key={height}
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-primary/20 to-primary/80"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <Separator />
                <div className="flex flex-col gap-3">
                  <Progress
                    value={30}
                    aria-label="Contributions share of projected balance"
                    className="gap-2"
                  >
                    <ProgressLabel>Your contributions</ProgressLabel>
                    <span className="ml-auto text-sm text-muted-foreground tabular-nums">
                      $180,000
                    </span>
                  </Progress>
                  <Progress
                    value={70}
                    aria-label="Compound interest share of projected balance"
                    className="gap-2"
                  >
                    <ProgressLabel>Compound interest</ProgressLabel>
                    <span className="ml-auto text-sm text-muted-foreground tabular-nums">
                      $429,966
                    </span>
                  </Progress>
                </div>
              </CardContent>
              <CardFooter className="justify-between text-xs">
                <span className="text-muted-foreground">
                  Money invested ×3.4
                </span>
                <span className="font-medium tabular-nums">$609,966 total</span>
              </CardFooter>
            </Card>

            <div className="order-1 flex flex-col items-start gap-5 lg:order-2">
              <Badge variant="outline" className="w-fit">
                Compound interest
              </Badge>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Let time do the heavy lifting.
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Small, consistent contributions can add up to something
                remarkable. Fincalc lets you see the curve, compare scenarios,
                and understand exactly how much of your future balance comes
                from interest.
              </p>
              <ul className="flex flex-col gap-4">
                {compoundPoints.map(({ icon: Icon, title, description }) => (
                  <li key={title} className="flex gap-3">
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
                      <Icon className="size-4" />
                    </span>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium">{title}</span>
                      <span className="text-sm leading-relaxed text-muted-foreground">
                        {description}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <a
                href="/compound-interest-calculator"
                className={cn(buttonVariants(), "h-9 px-4")}
              >
                Open compound interest calculator
                <ArrowRightIcon data-icon="inline-end" />
              </a>
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="scroll-mt-20 border-b border-border/60"
        >
          <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex max-w-2xl flex-col gap-3">
              <Badge variant="outline" className="w-fit">
                Why Fincalc
              </Badge>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Less spreadsheet. More certainty.
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Every result is designed to answer the question behind the
                number — not just give you another figure to decode.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map(({ icon: Icon, title, description }) => (
                <Card key={title} size="sm" className="h-full">
                  <CardHeader>
                    <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-4" />
                    </span>
                    <CardTitle>{title}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section
          id="faq"
          className="scroll-mt-20 border-b border-border/60 bg-muted/30"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
            <div className="flex flex-col items-start gap-3">
              <Badge variant="outline" className="w-fit">
                FAQ
              </Badge>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Questions, answered.
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Everything you need to know before you start calculating. Still
                curious? The calculators include plain-language notes beside
                every result.
              </p>
            </div>

            <Card>
              <CardContent>
                <Accordion defaultValue={["item-1"]}>
                  {faqs.map((faq, index) => (
                    <AccordionItem
                      key={faq.question}
                      value={`item-${index + 1}`}
                    >
                      <AccordionTrigger className="py-4">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="leading-relaxed text-muted-foreground">
                          {faq.answer}
                        </p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="border-b border-border/60">
          <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
            <Card className="overflow-hidden">
              <CardContent className="relative flex flex-col items-start gap-6 py-10 sm:py-14 lg:items-center lg:text-center">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-muted/60 via-background to-background"
                />
                <div className="relative flex flex-col items-start gap-4 lg:items-center">
                  <Badge variant="secondary" className="w-fit">
                    <SparklesIcon data-icon="inline-start" />
                    Start with clarity
                  </Badge>
                  <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                    Ready to run the numbers?
                  </h2>
                  <p className="max-w-xl leading-relaxed text-muted-foreground">
                    Open a calculator and get a clear answer in seconds. No
                    account, no spreadsheets, and no cost — ever.
                  </p>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href="/mortgage-repayments-calculator"
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        "h-11 px-5",
                      )}
                    >
                      Open the calculators
                      <ArrowRightIcon data-icon="inline-end" />
                    </a>
                    <a
                      href="#faq"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "lg" }),
                        "h-11 px-5",
                      )}
                    >
                      Read the FAQ
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="mt-auto">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-[1.5fr_1fr_1fr]">
            <div className="flex flex-col gap-3">
              <a href="#" className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <CalculatorIcon className="size-4" />
                </span>
                <span className="text-base font-semibold tracking-tight">
                  Fincalc
                </span>
              </a>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                Clear, private calculators for the financial decisions that
                matter.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium">Calculators</span>
              <a
                href="/mortgage-repayments-calculator"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Mortgage repayments
              </a>
              <a
                href="/compound-interest-calculator"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Compound interest
              </a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium">Explore</span>
              <a
                href="#features"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Why Fincalc
              </a>
              <a
                href="#faq"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                FAQ
              </a>
            </div>
          </div>
          <Separator />
          <div className="flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Fincalc. All rights reserved.</p>
            <p className="max-w-xl leading-relaxed sm:text-right">
              Fincalc provides estimates for planning only and is not financial
              advice. Always confirm figures with your lender or adviser.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
