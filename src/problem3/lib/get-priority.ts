const BLOCKCHAIN_PRIORITY: Record<string, number> = {
	Osmosis: 100,
	Ethereum: 50,
	Arbitrum: 30,
	Zilliqa: 20,
	Neo: 20,
} as const;

export const getPriority = (blockchain: string): number => {
	return BLOCKCHAIN_PRIORITY[blockchain] ?? -99;
};
