import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import type { Token } from "@/types";

// Calculate the "to" amount based on exchange rate
export function calculateToAmount(
	fromAmount: number,
	fromPrice: number,
	toPrice: number,
): number {
	if (toPrice === 0) return 0;
	return (fromAmount * fromPrice) / toPrice;
}

// Calculate the "from" amount (reverse calculation)
export function calculateFromAmount(
	toAmount: number,
	fromPrice: number,
	toPrice: number,
): number {
	if (fromPrice === 0) return 0;
	return (toAmount * toPrice) / fromPrice;
}

// Calculate USD value
export function calculateUsdValue(amount: number, price: number): number {
	return amount * price;
}

// Calculate exchange rate
export function calculateExchangeRate(
	fromPrice: number,
	toPrice: number,
): number {
	if (toPrice === 0) return 0;
	return fromPrice / toPrice;
}

// Format number with proper decimals
export function formatNumber(value: number, decimals = 6): string {
	return value.toLocaleString("en-US", {
		minimumFractionDigits: 2,
		maximumFractionDigits: decimals,
	});
}

// Validate swap inputs
export function validateSwap(
	fromToken: Token | null,
	toToken: Token | null,
	amount: string,
): string | null {
	if (!fromToken || !toToken) {
		return "Please select both tokens";
	}

	if (fromToken.symbol === toToken.symbol) {
		return "Cannot swap same token";
	}

	if (!amount || amount === "0") {
		return "Enter an amount";
	}

	const numAmount = Number.parseFloat(amount);
	if (Number.isNaN(numAmount) || numAmount <= 0) {
		return "Invalid amount";
	}

	return null;
}

// Get token icon URL
export function getTokenIconUrl(symbol: string): string {
	return `https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/${symbol}.svg`;
}

// Popular tokens list
export const POPULAR_TOKENS = [
	"ETH",
	"USDC",
	"BTC",
	"USDT",
	"WBTC",
	"DAI",
	"SWTH",
];
export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}
