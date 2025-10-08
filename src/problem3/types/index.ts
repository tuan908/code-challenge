// Mock type
export interface BoxProps {}

type Blockchain = "Osmosis" | "Ethereum" | "Arbitrum" | "Zilliqa" | "Neo";

export interface WalletBalance {
	currency: string;
	amount: number;
	blockchain: Blockchain;
}

export interface FormattedWalletBalance extends WalletBalance {
	formatted: string;
}
