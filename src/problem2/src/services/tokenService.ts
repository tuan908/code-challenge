import { VITE_ICONS_URL, VITE_PRICES_URL } from "@/constants";
import { POPULAR_TOKENS } from "@/lib/utils";
import { PriceDataSchema, type PriceData, type Token } from "@/types";

// Token name mapping
const TOKEN_NAMES: Record<string, string> = {
	ETH: "Ethereum",
	USDC: "USD Coin",
	BTC: "Bitcoin",
	USDT: "Tether",
	WBTC: "Wrapped Bitcoin",
	DAI: "Dai Stablecoin",
	SWTH: "Switcheo",
	LUNA: "Terra Luna",
	ATOM: "Cosmos",
	DOT: "Polkadot",
	SOL: "Solana",
	MATIC: "Polygon",
	AVAX: "Avalanche",
	LINK: "Chainlink",
	UNI: "Uniswap",
};

export async function fetchTokenPrices(): Promise<Token[]> {
	const response = await fetch(VITE_PRICES_URL);

	if (!response.ok) {
		throw new Error("Failed to fetch token prices");
	}

	const data = await response.json();

	// Validate and parse the data
	const priceDataArray = data.map((item: unknown) =>
		PriceDataSchema.parse(item),
	);

	// Group by currency and get the latest price
	const latestPrices = new Map<string, PriceData>();

	for (const item of priceDataArray) {
		const existing = latestPrices.get(item.currency);
		if (!existing || new Date(item.date) > new Date(existing.date)) {
			latestPrices.set(item.currency, item);
		}
	}

	// Convert to Token objects
	const tokens: Token[] = Array.from(latestPrices.values())
		.filter((item) => item.price > 0) // Only include tokens with valid prices
		.map((item) => ({
			symbol: item.currency,
			name: TOKEN_NAMES[item.currency] || item.currency,
			price: item.price,
			icon: getIconUrl(item.currency),
			isPopular: POPULAR_TOKENS.includes(item.currency),
			change24h: 0, // API doesn't provide this, so we default to 0
		}))
		.sort((a, b) => {
			// Sort by popular first, then alphabetically
			if (a.isPopular && !b.isPopular) return -1;
			if (!a.isPopular && b.isPopular) return 1;
			return a.symbol.localeCompare(b.symbol);
		});

	return tokens;
}

export const getIconUrl = (currency: string) =>
	`${VITE_ICONS_URL}/${currency}.svg`;
