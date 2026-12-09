"use client";

import * as React from "react";
import {
  CalendarClockIcon,
  CircleDollarSignIcon,
  PercentIcon,
  TrendingUpIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Progress, ProgressLabel } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Frequency = "monthly" | "quarterly" | "yearly";

type Inputs = {
  initialInvestment: string;
  contribution: string;
  contributionFrequency: Frequency;
  interestRate: string;
  compoundingFrequency: Frequency;
  years: string;
};

type ScheduleRow = {
  period: number;
  year: number;
  contributed: number;
  interest: number;
  totalContributions: number;
  totalInterest: number;
  balance: number;
};

type Calculation = {
  balance: number;
  totalContributions: number;
  totalInterest: number;
  contributionShare: number;
  interestShare: number;
  growthMultiple: number;
  schedule: ScheduleRow[];
  yearlySchedule: ScheduleRow[];
  valid: boolean;
  months: number;
};

const DEFAULT_INPUTS: Inputs = {
  initialInvestment: "10000",
  contribution: "500",
  contributionFrequency: "monthly",
  interestRate: "7",
  compoundingFrequency: "monthly",
  years: "30",
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const currencyPrecise = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const frequencyLabels: Record<Frequency, string> = {
  monthly: "Monthly",
  quarterly: "Quarterly",
  yearly: "Yearly",
};

const frequencyMonths: Record<Frequency, number> = {
  monthly: 1,
  quarterly: 3,
  yearly: 12,
};

const periodsPerYear: Record<Frequency, number> = {
  monthly: 12,
  quarterly: 4,
  yearly: 1,
};

function parseNumber(value: string) {
  const cleaned = value.replace(/,/g, "").trim();
  if (cleaned === "") return 0;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function formatYears(years: number) {
  if (!Number.isFinite(years) || years <= 0) return "—";
  const rounded = Math.round(years * 100) / 100;
  if (Number.isInteger(rounded)) {
    return `${rounded} year${rounded === 1 ? "" : "s"}`;
  }
  return `${rounded} years`;
}

function isFrequency(value: string | null): value is Frequency {
  return value === "monthly" || value === "quarterly" || value === "yearly";
}

function calculate(inputs: Inputs): Calculation {
  const initial = Math.max(0, parseNumber(inputs.initialInvestment));
  const contribution = Math.max(0, parseNumber(inputs.contribution));
  const annualRate = Math.max(0, parseNumber(inputs.interestRate));
  const years = Math.max(0, parseNumber(inputs.years));

  const contributionEvery = frequencyMonths[inputs.contributionFrequency];
  const compoundsPerYear = periodsPerYear[inputs.compoundingFrequency];

  const empty: Calculation = {
    balance: 0,
    totalContributions: 0,
    totalInterest: 0,
    contributionShare: 0,
    interestShare: 0,
    growthMultiple: 0,
    schedule: [],
    yearlySchedule: [],
    valid: false,
    months: 0,
  };

  if (years <= 0) return empty;
  if (initial <= 0 && contribution <= 0) return empty;

  const totalMonths = Math.round(years * 12);
  if (totalMonths <= 0 || totalMonths > 1200) return empty;

  const ratePerPeriod = annualRate / 100 / compoundsPerYear;
  const monthsPerCompoundPeriod = 12 / compoundsPerYear;

  let balance = initial;
  let totalContributions = initial;
  let totalInterest = 0;
  const schedule: ScheduleRow[] = [];

  for (let month = 1; month <= totalMonths; month++) {
    // Interest is applied at the end of each compounding period.
    let interestThisMonth = 0;
    if (month % monthsPerCompoundPeriod === 0 && ratePerPeriod > 0) {
      interestThisMonth = balance * ratePerPeriod;
      balance += interestThisMonth;
      totalInterest += interestThisMonth;
    }

    // Contributions are added at the end of each contribution period.
    let contributedThisMonth = 0;
    if (contribution > 0 && month % contributionEvery === 0) {
      balance += contribution;
      totalContributions += contribution;
      contributedThisMonth = contribution;
    }

    schedule.push({
      period: month,
      year: Math.ceil(month / 12),
      contributed: contributedThisMonth,
      interest: interestThisMonth,
      totalContributions,
      totalInterest,
      balance,
    });
  }

  const yearlyMap = new Map<number, ScheduleRow>();
  for (const row of schedule) {
    const existing = yearlyMap.get(row.year);
    if (!existing) {
      yearlyMap.set(row.year, { ...row });
    } else {
      existing.contributed += row.contributed;
      existing.interest += row.interest;
      existing.totalContributions = row.totalContributions;
      existing.totalInterest = row.totalInterest;
      existing.balance = row.balance;
      existing.period = row.period;
    }
  }

  const yearlySchedule = Array.from(yearlyMap.values()).sort(
    (a, b) => a.year - b.year,
  );

  const contributionShare =
    balance > 0 ? (totalContributions / balance) * 100 : 0;
  const interestShare = balance > 0 ? (totalInterest / balance) * 100 : 0;
  const growthMultiple =
    totalContributions > 0 ? balance / totalContributions : 0;

  return {
    balance,
    totalContributions,
    totalInterest,
    contributionShare,
    interestShare,
    growthMultiple,
    schedule,
    yearlySchedule,
    valid: true,
    months: totalMonths,
  };
}

export function CompoundInterestCalculator() {
  const [inputs, setInputs] = React.useState<Inputs>(DEFAULT_INPUTS);

  function update<K extends keyof Inputs>(key: K, value: Inputs[K]) {
    setInputs((prev) => ({ ...prev, [key]: value }));
  }

  const result = React.useMemo(() => calculate(inputs), [inputs]);
  const hasContributions = parseNumber(inputs.contribution) > 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <CircleDollarSignIcon className="size-4" />
              </span>
              Investment details
            </CardTitle>
            <CardDescription>
              Adjust the numbers below. Your projection updates instantly.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="initial-investment">
                  Initial investment
                </FieldLabel>
                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                    $
                  </span>
                  <Input
                    id="initial-investment"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="100"
                    placeholder="10000"
                    value={inputs.initialInvestment}
                    onChange={(e) =>
                      update("initialInvestment", e.target.value)
                    }
                    className="pl-7"
                  />
                </div>
                <FieldDescription>
                  The amount you start with today.
                </FieldDescription>
              </Field>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="contribution">
                    Regular contribution
                  </FieldLabel>
                  <div className="relative">
                    <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                      $
                    </span>
                    <Input
                      id="contribution"
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step="50"
                      placeholder="500"
                      value={inputs.contribution}
                      onChange={(e) => update("contribution", e.target.value)}
                      className="pl-7"
                    />
                  </div>
                  <FieldDescription>
                    How much you add on a regular basis.
                  </FieldDescription>
                </Field>

                <Field>
                  <FieldLabel htmlFor="contribution-frequency">
                    Contribution frequency
                  </FieldLabel>
                  <Select
                    value={inputs.contributionFrequency}
                    onValueChange={(value) => {
                      if (isFrequency(value)) {
                        update("contributionFrequency", value);
                      }
                    }}
                  >
                    <SelectTrigger
                      id="contribution-frequency"
                      className="w-full"
                    >
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="yearly">Yearly</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <FieldDescription>
                    How often you make contributions.
                  </FieldDescription>
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="interest-rate">
                    Annual interest rate
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      id="interest-rate"
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step="0.1"
                      placeholder="7"
                      value={inputs.interestRate}
                      onChange={(e) => update("interestRate", e.target.value)}
                      className="pr-10"
                    />
                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground">
                      %
                    </span>
                  </div>
                  <FieldDescription>
                    Expected annual rate of return.
                  </FieldDescription>
                </Field>

                <Field>
                  <FieldLabel htmlFor="compounding-frequency">
                    Compounding frequency
                  </FieldLabel>
                  <Select
                    value={inputs.compoundingFrequency}
                    onValueChange={(value) => {
                      if (isFrequency(value)) {
                        update("compoundingFrequency", value);
                      }
                    }}
                  >
                    <SelectTrigger
                      id="compounding-frequency"
                      className="w-full"
                    >
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="yearly">Yearly</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <FieldDescription>
                    How often interest is calculated.
                  </FieldDescription>
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="years">Investment length</FieldLabel>
                <div className="relative">
                  <Input
                    id="years"
                    type="number"
                    inputMode="decimal"
                    min={1}
                    max={100}
                    step="1"
                    placeholder="30"
                    value={inputs.years}
                    onChange={(e) => update("years", e.target.value)}
                    className="pr-10"
                  />
                  <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground">
                    yrs
                  </span>
                </div>
                <FieldDescription>
                  How long you plan to invest.
                </FieldDescription>
              </Field>
            </FieldGroup>
          </CardContent>
          <CardFooter className="text-xs text-muted-foreground">
            Estimates only. Actual returns will vary with market conditions.
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <TrendingUpIcon className="size-4" />
              </span>
              Your projection
            </CardTitle>
            <CardDescription>
              A clear breakdown of how your money could grow.
            </CardDescription>
            <CardAction>
              <Badge variant="secondary">
                {frequencyLabels[inputs.compoundingFrequency]}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Projected balance
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
                  {result.valid ? currencyPrecise.format(result.balance) : "—"}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {result.valid
                  ? `After ${formatYears(parseNumber(inputs.years))} at ${inputs.interestRate || "0"}% annual interest.`
                  : "Enter your details to see a projection."}
              </p>
            </div>

            <Separator />

            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">
                  Initial investment
                </dt>
                <dd className="font-medium tabular-nums">
                  {result.valid
                    ? currency.format(parseNumber(inputs.initialInvestment))
                    : "—"}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">
                  Total contributions
                </dt>
                <dd className="font-medium tabular-nums">
                  {result.valid
                    ? currency.format(result.totalContributions)
                    : "—"}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">
                  Interest earned
                </dt>
                <dd className="font-medium tabular-nums">
                  {result.valid ? currency.format(result.totalInterest) : "—"}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">
                  Growth multiple
                </dt>
                <dd className="font-medium tabular-nums">
                  {result.valid && result.growthMultiple > 0
                    ? `${result.growthMultiple.toFixed(2)}×`
                    : "—"}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">
                  Contribution frequency
                </dt>
                <dd className="font-medium">
                  {frequencyLabels[inputs.contributionFrequency]}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">Time horizon</dt>
                <dd className="font-medium tabular-nums">
                  {parseNumber(inputs.years) > 0
                    ? formatYears(parseNumber(inputs.years))
                    : "—"}
                </dd>
              </div>
            </dl>

            <Separator />

            <div className="flex flex-col gap-3">
              <Progress
                value={result.valid ? result.contributionShare : 0}
                aria-label="Contributions share of projected balance"
                className="gap-2"
              >
                <ProgressLabel>Contributions</ProgressLabel>
                <span className="ml-auto text-sm text-muted-foreground tabular-nums">
                  {result.valid
                    ? `${result.contributionShare.toFixed(0)}%`
                    : "—"}
                </span>
              </Progress>
              <Progress
                value={result.valid ? result.interestShare : 0}
                aria-label="Interest share of projected balance"
                className="gap-2"
              >
                <ProgressLabel>Interest</ProgressLabel>
                <span className="ml-auto text-sm text-muted-foreground tabular-nums">
                  {result.valid ? `${result.interestShare.toFixed(0)}%` : "—"}
                </span>
              </Progress>
            </div>
          </CardContent>
          <CardFooter className="justify-between text-xs">
            <span className="text-muted-foreground">
              {result.valid
                ? `${currency.format(result.totalContributions)} contributed over ${formatYears(parseNumber(inputs.years))}`
                : "Enter investment details to see results"}
            </span>
            <span className="font-medium tabular-nums">
              {result.valid ? currency.format(result.balance) : ""}
            </span>
          </CardFooter>
        </Card>
      </div>

      {hasContributions && result.valid ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <CalendarClockIcon className="size-4" />
              </span>
              Contribution impact
            </CardTitle>
            <CardDescription>
              How regular contributions help your balance grow over{" "}
              {formatYears(parseNumber(inputs.years))}.
            </CardDescription>
            <CardAction>
              <Badge variant="outline">Summary</Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-muted/60 p-4">
                <p className="text-xs text-muted-foreground">
                  Total contributions
                </p>
                <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                  {currency.format(result.totalContributions)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Including your initial{" "}
                  {currency.format(parseNumber(inputs.initialInvestment))}{" "}
                  investment
                </p>
              </div>
              <div className="rounded-lg bg-muted/60 p-4">
                <p className="text-xs text-muted-foreground">Interest earned</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-primary">
                  {currency.format(result.totalInterest)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {result.interestShare.toFixed(0)}% of your final balance
                </p>
              </div>
              <div className="rounded-lg bg-muted/60 p-4">
                <p className="text-xs text-muted-foreground">Final balance</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                  {currency.format(result.balance)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {result.growthMultiple > 0
                    ? `${result.growthMultiple.toFixed(2)}× what you contributed`
                    : "—"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <PercentIcon className="size-4" />
            </span>
            Growth schedule
          </CardTitle>
          <CardDescription>
            See how contributions and interest build your balance over time.
          </CardDescription>
          <CardAction>
            <Badge variant="outline">
              {result.valid ? formatYears(parseNumber(inputs.years)) : "—"}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          {result.valid ? (
            <Tabs defaultValue="yearly" className="gap-4">
              <TabsList>
                <TabsTrigger value="yearly">Yearly</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
              </TabsList>
              <TabsContent value="yearly">
                <div className="max-h-[480px] overflow-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Year</TableHead>
                        <TableHead className="text-right">
                          Contributions
                        </TableHead>
                        <TableHead className="text-right">Interest</TableHead>
                        <TableHead className="text-right">
                          Total contributions
                        </TableHead>
                        <TableHead className="text-right">
                          Total interest
                        </TableHead>
                        <TableHead className="text-right">Balance</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {result.yearlySchedule.map((row) => (
                        <TableRow key={row.year}>
                          <TableCell className="font-medium">
                            {row.year}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {currency.format(row.contributed)}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground tabular-nums">
                            {currency.format(row.interest)}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {currency.format(row.totalContributions)}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground tabular-nums">
                            {currency.format(row.totalInterest)}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {currency.format(row.balance)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
              <TabsContent value="monthly">
                <div className="max-h-[480px] overflow-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Month</TableHead>
                        <TableHead className="text-right">
                          Contributions
                        </TableHead>
                        <TableHead className="text-right">Interest</TableHead>
                        <TableHead className="text-right">
                          Total contributions
                        </TableHead>
                        <TableHead className="text-right">
                          Total interest
                        </TableHead>
                        <TableHead className="text-right">Balance</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {result.schedule.map((row) => (
                        <TableRow key={row.period}>
                          <TableCell className="font-medium">
                            {row.period}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {row.contributed > 0
                              ? currency.format(row.contributed)
                              : "—"}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground tabular-nums">
                            {row.interest > 0
                              ? currency.format(row.interest)
                              : "—"}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {currency.format(row.totalContributions)}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground tabular-nums">
                            {currency.format(row.totalInterest)}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {currency.format(row.balance)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            </Tabs>
          ) : (
            <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
              Enter an initial investment, contribution, rate, and time horizon
              to see the full growth schedule.
            </div>
          )}
        </CardContent>
        {result.valid ? (
          <CardFooter className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>
              Showing {result.yearlySchedule.length} year
              {result.yearlySchedule.length === 1 ? "" : "s"} (
              {result.schedule.length} months).
            </span>
            <span className="tabular-nums">
              Total interest: {currency.format(result.totalInterest)}
            </span>
          </CardFooter>
        ) : null}
      </Card>
    </div>
  );
}
