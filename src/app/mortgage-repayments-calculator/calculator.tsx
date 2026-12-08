"use client";

import * as React from "react";
import {
  CalendarClockIcon,
  CircleDollarSignIcon,
  PercentIcon,
  PiggyBankIcon,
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

type Inputs = {
  loanAmount: string;
  interestRate: string;
  loanTermYears: string;
  extraRepayment: string;
};

type ScheduleRow = {
  period: number;
  year: number;
  payment: number;
  principal: number;
  interest: number;
  extra: number;
  balance: number;
  totalInterest: number;
};

type Calculation = {
  payment: number;
  basePayment: number;
  totalPaid: number;
  totalInterest: number;
  baseTotalInterest: number;
  baseTotalPaid: number;
  payoffMonths: number;
  basePayoffMonths: number;
  schedule: ScheduleRow[];
  yearlySchedule: ScheduleRow[];
  principalShare: number;
  interestShare: number;
  interestSaved: number;
  monthsSaved: number;
  valid: boolean;
};

const DEFAULT_INPUTS: Inputs = {
  loanAmount: "450000",
  interestRate: "6.2",
  loanTermYears: "30",
  extraRepayment: "0",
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

function parseNumber(value: string) {
  const cleaned = value.replace(/,/g, "").trim();
  if (cleaned === "") return 0;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function formatMonths(months: number) {
  if (!Number.isFinite(months) || months <= 0) return "—";
  const total = Math.round(months);
  const years = Math.floor(total / 12);
  const rem = total % 12;
  if (years === 0) return `${rem} month${rem === 1 ? "" : "s"}`;
  if (rem === 0) return `${years} year${years === 1 ? "" : "s"}`;
  return `${years} yr ${rem} mo`;
}

function calculate(inputs: Inputs): Calculation {
  const principal = Math.max(0, parseNumber(inputs.loanAmount));
  const annualRate = Math.max(0, parseNumber(inputs.interestRate));
  const years = Math.max(0, parseNumber(inputs.loanTermYears));
  const extra = Math.max(0, parseNumber(inputs.extraRepayment));

  const periodsPerYear = 12;
  const totalPeriods = Math.round(years * periodsPerYear);
  const monthlyRate = annualRate / 100 / periodsPerYear;

  const empty: Calculation = {
    payment: 0,
    basePayment: 0,
    totalPaid: 0,
    totalInterest: 0,
    baseTotalInterest: 0,
    baseTotalPaid: 0,
    payoffMonths: 0,
    basePayoffMonths: 0,
    schedule: [],
    yearlySchedule: [],
    principalShare: 0,
    interestShare: 0,
    interestSaved: 0,
    monthsSaved: 0,
    valid: false,
  };

  if (principal <= 0 || years <= 0 || totalPeriods <= 0) {
    return empty;
  }

  const basePayment =
    monthlyRate === 0
      ? principal / totalPeriods
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, totalPeriods)) /
        (Math.pow(1 + monthlyRate, totalPeriods) - 1);

  if (!Number.isFinite(basePayment) || basePayment <= 0) {
    return empty;
  }

  // Base schedule (no extra) for comparison
  let baseBalance = principal;
  let baseTotalInterest = 0;
  let baseMonths = 0;
  for (let i = 0; i < totalPeriods && baseBalance > 0.01; i++) {
    const interest = baseBalance * monthlyRate;
    const principalPart = Math.min(basePayment - interest, baseBalance);
    const actualPrincipal = Math.max(0, principalPart);
    baseBalance = Math.max(0, baseBalance - actualPrincipal);
    baseTotalInterest += interest;
    baseMonths += 1;
    if (actualPrincipal <= 0 && interest <= 0) break;
  }
  const baseTotalPaid = principal + baseTotalInterest;

  // Schedule with extra repayments
  const schedule: ScheduleRow[] = [];
  let balance = principal;
  let totalInterest = 0;
  let totalPaid = 0;
  let month = 0;
  const maxMonths = totalPeriods + 1200; // safety cap

  while (balance > 0.01 && month < maxMonths) {
    month += 1;
    const interest = balance * monthlyRate;
    let scheduledPayment = basePayment;
    if (monthlyRate === 0) {
      scheduledPayment = Math.min(basePayment, balance);
    } else {
      scheduledPayment = Math.min(basePayment, balance + interest);
    }

    const principalPart = Math.min(scheduledPayment - interest, balance);
    const safePrincipal = Math.max(0, principalPart);
    const extraPart = Math.min(extra, Math.max(0, balance - safePrincipal));
    const actualPayment = safePrincipal + interest + extraPart;
    balance = Math.max(0, balance - safePrincipal - extraPart);
    totalInterest += interest;
    totalPaid += actualPayment;

    schedule.push({
      period: month,
      year: Math.ceil(month / 12),
      payment: actualPayment,
      principal: safePrincipal + extraPart,
      interest,
      extra: extraPart,
      balance,
      totalInterest,
    });

    if (safePrincipal + extraPart <= 0) break;
  }

  // Yearly aggregation
  const yearlyMap = new Map<number, ScheduleRow>();
  for (const row of schedule) {
    const existing = yearlyMap.get(row.year);
    if (!existing) {
      yearlyMap.set(row.year, { ...row });
    } else {
      existing.payment += row.payment;
      existing.principal += row.principal;
      existing.interest += row.interest;
      existing.extra += row.extra;
      existing.balance = row.balance;
      existing.totalInterest = row.totalInterest;
      existing.period = row.period;
    }
  }
  const yearlySchedule = Array.from(yearlyMap.values()).sort(
    (a, b) => a.year - b.year,
  );

  const interestShare = totalPaid > 0 ? (totalInterest / totalPaid) * 100 : 0;
  const principalShare = totalPaid > 0 ? (principal / totalPaid) * 100 : 0;

  return {
    payment: basePayment + (extra > 0 ? extra : 0),
    basePayment,
    totalPaid,
    totalInterest,
    baseTotalInterest,
    baseTotalPaid,
    payoffMonths: month,
    basePayoffMonths: baseMonths,
    schedule,
    yearlySchedule,
    principalShare,
    interestShare,
    interestSaved: Math.max(0, baseTotalInterest - totalInterest),
    monthsSaved: Math.max(0, baseMonths - month),
    valid: true,
  };
}


export function MortgageCalculator() {
  const [inputs, setInputs] = React.useState<Inputs>(DEFAULT_INPUTS);

  function update<K extends keyof Inputs>(key: K, value: Inputs[K]) {
    setInputs((prev) => ({ ...prev, [key]: value }));
  }

  const result = React.useMemo(() => calculate(inputs), [inputs]);

  const hasExtra = parseNumber(inputs.extraRepayment) > 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <CircleDollarSignIcon className="size-4" />
              </span>
              Loan details
            </CardTitle>
            <CardDescription>
              Adjust the numbers below. Your results update instantly.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="loan-amount">Loan amount</FieldLabel>
                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                    $
                  </span>
                  <Input
                    id="loan-amount"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="1000"
                    placeholder="450000"
                    value={inputs.loanAmount}
                    onChange={(e) => update("loanAmount", e.target.value)}
                    className="pl-7"
                  />
                </div>
                <FieldDescription>The total amount you plan to borrow.</FieldDescription>
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="interest-rate">Interest rate</FieldLabel>
                  <div className="relative">
                    <Input
                      id="interest-rate"
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step="0.01"
                      placeholder="6.2"
                      value={inputs.interestRate}
                      onChange={(e) => update("interestRate", e.target.value)}
                      className="pr-10"
                    />
                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground">
                      %
                    </span>
                  </div>
                  <FieldDescription>Annual interest rate.</FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="loan-term">Loan term</FieldLabel>
                  <div className="relative">
                    <Input
                      id="loan-term"
                      type="number"
                      inputMode="decimal"
                      min={1}
                      step="1"
                      placeholder="30"
                      value={inputs.loanTermYears}
                      onChange={(e) => update("loanTermYears", e.target.value)}
                      className="pr-10"
                    />
                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground">
                      yrs
                    </span>
                  </div>
                  <FieldDescription>Length of the loan in years.</FieldDescription>
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="extra-repayment">Extra monthly repayment</FieldLabel>
                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                    $
                  </span>
                  <Input
                    id="extra-repayment"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="50"
                    placeholder="0"
                    value={inputs.extraRepayment}
                    onChange={(e) => update("extraRepayment", e.target.value)}
                    className="pl-7"
                  />
                </div>
                <FieldDescription>Optional. Added to each monthly payment to pay off your loan sooner.</FieldDescription>
              </Field>
            </FieldGroup>
          </CardContent>
          <CardFooter className="text-xs text-muted-foreground">
            Monthly repayments, principal and interest. Estimates only.
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <PiggyBankIcon className="size-4" />
              </span>
              Your repayment
            </CardTitle>
            <CardDescription>
              A clear breakdown of what this loan costs.
            </CardDescription>
            <CardAction>
              <Badge variant="secondary">Monthly</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                {hasExtra
                  ? "Monthly repayment (with extra)"
                  : "Monthly repayment"}
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
                  {result.valid ? currencyPrecise.format(result.payment) : "—"}
                </span>
                <span className="text-sm text-muted-foreground">/ month</span>
              </div>
              {hasExtra && result.valid ? (
                <p className="text-xs text-muted-foreground">
                  Includes {currency.format(parseNumber(inputs.extraRepayment))}{" "}
                  extra on top of the{" "}
                  {currencyPrecise.format(result.basePayment)} base repayment.
                </p>
              ) : null}
            </div>

            <Separator />

            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">Loan amount</dt>
                <dd className="font-medium tabular-nums">
                  {result.valid
                    ? currency.format(parseNumber(inputs.loanAmount))
                    : "—"}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">Interest rate</dt>
                <dd className="font-medium tabular-nums">
                  {parseNumber(inputs.interestRate) >= 0 &&
                  inputs.interestRate !== ""
                    ? `${inputs.interestRate}%`
                    : "—"}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">
                  Total interest
                </dt>
                <dd className="font-medium tabular-nums">
                  {result.valid ? currency.format(result.totalInterest) : "—"}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">Total paid</dt>
                <dd className="font-medium tabular-nums">
                  {result.valid ? currency.format(result.totalPaid) : "—"}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">Payoff time</dt>
                <dd className="font-medium tabular-nums">
                  {result.valid ? formatMonths(result.payoffMonths) : "—"}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">Loan term</dt>
                <dd className="font-medium tabular-nums">
                  {parseNumber(inputs.loanTermYears) > 0
                    ? formatMonths(
                        Math.round(parseNumber(inputs.loanTermYears) * 12),
                      )
                    : "—"}
                </dd>
              </div>
            </dl>

            <Separator />

            <div className="flex flex-col gap-3">
              <Progress
                value={result.valid ? result.principalShare : 0}
                aria-label="Principal share of total payments"
                className="gap-2"
              >
                <ProgressLabel>Principal</ProgressLabel>
                <span className="ml-auto text-sm text-muted-foreground tabular-nums">
                  {result.valid ? `${result.principalShare.toFixed(0)}%` : "—"}
                </span>
              </Progress>
              <Progress
                value={result.valid ? result.interestShare : 0}
                aria-label="Interest share of total payments"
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
                ? `${currency.format(parseNumber(inputs.loanAmount))} principal over ${formatMonths(result.payoffMonths)}`
                : "Enter loan details to see results"}
            </span>
            <span className="font-medium tabular-nums">
              {result.valid ? currency.format(result.totalPaid) : ""}
            </span>
          </CardFooter>
        </Card>
      </div>

      {hasExtra && result.valid ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <CalendarClockIcon className="size-4" />
              </span>
              Extra repayment impact
            </CardTitle>
            <CardDescription>
              How adding {currency.format(parseNumber(inputs.extraRepayment))}{" "}
              per month changes your loan.
            </CardDescription>
            <CardAction>
              <Badge variant="outline">Scenario</Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-muted/60 p-4">
                <p className="text-xs text-muted-foreground">Interest saved</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-primary">
                  {currency.format(result.interestSaved)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  vs. {currency.format(result.baseTotalInterest)} with no extra
                </p>
              </div>
              <div className="rounded-lg bg-muted/60 p-4">
                <p className="text-xs text-muted-foreground">Time saved</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                  {formatMonths(result.monthsSaved)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Paid off in {formatMonths(result.payoffMonths)}
                </p>
              </div>
              <div className="rounded-lg bg-muted/60 p-4">
                <p className="text-xs text-muted-foreground">Total paid</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                  {currency.format(result.totalPaid)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  vs. {currency.format(result.baseTotalPaid)} with no extra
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
            Amortization schedule
          </CardTitle>
          <CardDescription>
            See how each payment reduces your balance over time.
          </CardDescription>
          <CardAction>
            <Badge variant="outline">
              {result.valid ? formatMonths(result.payoffMonths) : "—"}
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
                        <TableHead className="text-right">Payment</TableHead>
                        <TableHead className="text-right">Principal</TableHead>
                        <TableHead className="text-right">Interest</TableHead>
                        <TableHead className="text-right">Extra</TableHead>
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
                            {currency.format(row.payment)}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {currency.format(row.principal)}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground tabular-nums">
                            {currency.format(row.interest)}
                          </TableCell>
                          <TableCell className="text-right tabular-nums text-muted-foreground">
                            {row.extra > 0 ? currency.format(row.extra) : "—"}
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
                        <TableHead className="text-right">Payment</TableHead>
                        <TableHead className="text-right">Principal</TableHead>
                        <TableHead className="text-right">Interest</TableHead>
                        <TableHead className="text-right">Extra</TableHead>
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
                            {currency.format(row.payment)}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {currency.format(row.principal)}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground tabular-nums">
                            {currency.format(row.interest)}
                          </TableCell>
                          <TableCell className="text-right tabular-nums text-muted-foreground">
                            {row.extra > 0 ? currency.format(row.extra) : "—"}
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
              Enter a loan amount, interest rate, and term to see the full
              amortization schedule.
            </div>
          )}
        </CardContent>
        {result.valid ? (
          <CardFooter className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>
              Showing {result.yearlySchedule.length} year
              {result.yearlySchedule.length === 1 ? "" : "s"} (
              {result.schedule.length} payments).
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
