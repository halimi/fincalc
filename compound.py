#!/usr/bin/env python3
"""Interactive compound growth calculator.

Prompts for investment inputs and calculates final balance, total
contributions, and total interest earned.
"""

from __future__ import annotations

import math
import sys
from typing import Dict


def calculate_investment_growth(
    initial_deposit: float,
    monthly_contribution: float,
    annual_interest_rate: float,
    compounding_frequency: str,
    years: float,
) -> Dict[str, float]:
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
            - final_balance
            - total_contributions
            - total_interest_earned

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

    # Contributions are added at the start of each month, then interest is applied.
    for _ in range(total_months):
        balance += monthly_contribution
        total_contributions += monthly_contribution
        balance *= 1 + monthly_rate

    total_interest_earned = balance - total_contributions
    if abs(total_interest_earned) < 1e-12:
        total_interest_earned = 0.0

    return {
        "final_balance": round(balance, 2),
        "total_contributions": round(total_contributions, 2),
        "total_interest_earned": round(total_interest_earned, 2),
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

    return 0


if __name__ == "__main__":
    raise SystemExit(main())

