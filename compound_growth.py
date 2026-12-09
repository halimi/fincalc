#!/usr/bin/env python3
"""Interactive compound growth calculator.

Prompts for investment inputs and calculates final balance, total
contributions, total interest earned, and a yearly growth schedule.
"""

from __future__ import annotations

import math
import sys
from typing import Any, Dict, List


def calculate_investment_growth(
    initial_deposit: float,
    monthly_contribution: float,
    annual_interest_rate: float,
    compounding_frequency: str,
    years: float,
) -> Dict[str, Any]:
    """Calculate investment growth with monthly contributions.

    Args:
        initial_deposit: Starting balance. Must be >= 0.
        monthly_contribution: Amount added at the start of each month. Must be >= 0.
        annual_interest_rate: Annual interest rate as a percentage (e.g. 5 for 5).
            Must be >= 0.
        compounding_frequency: "daily", "monthly", or "yearly".
        years: Investment time period in years. Must be >= 0.

    Returns:
        Dictionary with:
            - final_balance: Ending balance after the full period.
            - total_contributions: Initial deposit plus all monthly contributions.
            - total_interest_earned: Final balance minus total contributions.
            - growth_schedule: List of yearly snapshots. Each item contains:
                - year: Year number (or fractional final year, e.g. 2.5).
                - end_of_year_balance: Balance at the end of that year/period.
                - total_contributions: Total contributions to date at period end.
                - interest_earned: Interest earned during that year/period.
                - total_interest_earned_to_date: Total interest earned to date.

    Raises:
        ValueError: If any input is invalid.
    """
    frequency_map = {
        "daily": 365,
        "monthly": 12,
        "yearly": 1,
    }

    if not isinstance(compounding_frequency, str):
        raise ValueError("Compounding frequency must be text.")

    frequency = compounding_frequency.strip().lower()
    if frequency not in frequency_map:
        allowed = ", ".join(sorted(frequency_map))
        raise ValueError(
            f"Invalid compounding frequency '{compounding_frequency}'. "
            f"Choose one of: {allowed}."
        )

    values = {
        "initial_deposit": initial_deposit,
        "monthly_contribution": monthly_contribution,
        "annual_interest_rate": annual_interest_rate,
        "years": years,
    }
    for name, value in values.items():
        if isinstance(value, bool) or not isinstance(value, (int, float)):
            raise ValueError(f"{name.replace('_', ' ').title()} must be a number.")
        number = float(value)
        if not math.isfinite(number):
            raise ValueError(f"{name.replace('_', ' ').title()} must be a finite number.")
        if number < 0:
            raise ValueError(f"{name.replace('_', ' ').title()} must be 0 or greater.")

    initial_deposit = float(initial_deposit)
    monthly_contribution = float(monthly_contribution)
    annual_interest_rate = float(annual_interest_rate)
    years = float(years)

    total_months = int(round(years * 12))
    periods_per_year = frequency_map[frequency]
    annual_rate = annual_interest_rate / 100.0

    # Convert the selected compounding frequency to an equivalent monthly rate.
    if annual_rate == 0:
        monthly_rate = 0.0
    else:
        monthly_rate = (1 + annual_rate / periods_per_year) ** (periods_per_year / 12) - 1

    balance = initial_deposit
    total_contributions = initial_deposit
    previous_total_interest = 0.0
    growth_schedule: List[Dict[str, Any]] = []

    # Contributions are added at the start of each month, then interest is applied.
    for month in range(1, total_months + 1):
        balance += monthly_contribution
        total_contributions += monthly_contribution
        balance *= 1 + monthly_rate

        is_year_end = month % 12 == 0
        is_final_month = month == total_months

        if is_year_end or is_final_month:
            total_interest_to_date = balance - total_contributions
            interest_earned_for_period = total_interest_to_date - previous_total_interest

            # Use whole numbers for full years (1, 2, 3) and a decimal for partial
            # final periods (e.g. 2.5 years).
            year_value: float | int
            if month % 12 == 0:
                year_value = month // 12
            else:
                year_value = round(month / 12, 4)
                if isinstance(year_value, float) and year_value.is_integer():
                    year_value = int(year_value)

            growth_schedule.append(
                {
                    "year": year_value,
                    "end_of_year_balance": round(balance + 0.0, 2),
                    "total_contributions": round(total_contributions + 0.0, 2),
                    "interest_earned": round(interest_earned_for_period + 0.0, 2),
                    "total_interest_earned_to_date": round(
                        total_interest_to_date + 0.0, 2
                    ),
                }
            )
            previous_total_interest = total_interest_to_date

    total_interest_earned = balance - total_contributions
    if abs(total_interest_earned) < 1e-12:
        total_interest_earned = 0.0
    if abs(balance) < 1e-12:
        balance = 0.0

    return {
        "final_balance": round(balance, 2),
        "total_contributions": round(total_contributions, 2),
        "total_interest_earned": round(total_interest_earned, 2),
        "growth_schedule": growth_schedule,
    }


def prompt_float(prompt: str, *, allow_zero: bool = True) -> float:
    """Prompt for a non-negative numeric value."""
    while True:
        raw = input(prompt).strip()
        try:
            value = float(raw)
        except ValueError:
            print("Please enter a valid number (for example: 1000 or 5.5).")
            continue

        if not math.isfinite(value):
            print("Please enter a finite number.")
            continue

        if allow_zero and value < 0:
            print("Please enter a value that is 0 or greater.")
            continue
        if not allow_zero and value <= 0:
            print("Please enter a value greater than 0.")
            continue

        return value


def prompt_compounding_frequency() -> str:
    """Prompt for a valid compounding frequency."""
    options = {"daily", "monthly", "yearly"}
    while True:
        raw = input("Compounding frequency (daily, monthly, yearly): ").strip().lower()
        if raw in options:
            return raw
        print("Please choose one of: daily, monthly, yearly.")


def format_money(amount: float) -> str:
    """Format a number as currency-like text."""
    return f"${amount:,.2f}"


def print_growth_schedule(growth_schedule: List[Dict[str, Any]]) -> None:
    """Print the yearly growth schedule as a table."""
    if not growth_schedule:
        print("No growth schedule (time period is 0).")
        return

    headers = (
        "Year",
        "End Balance",
        "Total Contributions",
        "Interest (Year)",
        "Total Interest",
    )
    rows: List[tuple[str, str, str, str, str]] = []
    for entry in growth_schedule:
        rows.append(
            (
                str(entry["year"]),
                format_money(float(entry["end_of_year_balance"])),
                format_money(float(entry["total_contributions"])),
                format_money(float(entry["interest_earned"])),
                format_money(float(entry["total_interest_earned_to_date"])),
            )
        )

    widths = [
        max(len(headers[i]), max(len(row[i]) for row in rows))
        for i in range(len(headers))
    ]

    def fmt_row(row: tuple[str, ...]) -> str:
        return "  ".join(row[i].rjust(widths[i]) for i in range(len(row)))

    print(fmt_row(headers))
    print(fmt_row(tuple("-" * width for width in widths)))
    for row in rows:
        print(fmt_row(row))


def main() -> int:
    """Run the interactive CLI."""
    print("Compound Growth Calculator")
    print("Enter the values below to calculate your investment growth.\n")

    try:
        initial_deposit = prompt_float("Initial deposit: ", allow_zero=True)
        monthly_contribution = prompt_float("Monthly contribution: ", allow_zero=True)
        annual_interest_rate = prompt_float(
            "Annual interest rate (%), e.g. 5 for 5%: ",
            allow_zero=True,
        )
        compounding_frequency = prompt_compounding_frequency()
        years = prompt_float("Time period (years): ", allow_zero=True)

        result = calculate_investment_growth(
            initial_deposit=initial_deposit,
            monthly_contribution=monthly_contribution,
            annual_interest_rate=annual_interest_rate,
            compounding_frequency=compounding_frequency,
            years=years,
        )
    except (KeyboardInterrupt, EOFError):
        print("\nInput cancelled.")
        return 1
    except ValueError as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1

    print("\nResults")
    print("-------")
    print(f"Final balance:         {format_money(result['final_balance'])}")
    print(f"Total contributions:   {format_money(result['total_contributions'])}")
    print(f"Total interest earned: {format_money(result['total_interest_earned'])}")

    print("\nGrowth Schedule")
    print("---------------")
    print_growth_schedule(result["growth_schedule"])

    return 0


if __name__ == "__main__":
    raise SystemExit(main())

