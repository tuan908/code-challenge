import { z } from "zod";

// API Response Schema
export const PriceDataSchema = z.object({
	currency: z.string(),
	date: z.string(),
	price: z.number(),
});

export const TokenSchema = z.object({
	symbol: z.string(),
	name: z.string(),
	price: z.number(),
	icon: z.string(),
	change24h: z.number().optional(),
	isPopular: z.boolean().optional(),
});

export type PriceData = z.infer<typeof PriceDataSchema>;
export type Token = z.infer<typeof TokenSchema>;

// Swap Validation Schema
export const SwapInputSchema = z.object({
	fromToken: TokenSchema.nullable(),
	toToken: TokenSchema.nullable(),
	fromAmount: z.string().refine((val) => {
		if (!val) return false;
		const num = Number.parseFloat(val);
		return !Number.isNaN(num) && num > 0;
	}, "Amount must be greater than 0"),
});

export type SwapInput = z.infer<typeof SwapInputSchema>;
