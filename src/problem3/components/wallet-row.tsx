// Mock implementation of WalletRow, adjust base on requirement:
import type { FC } from "react";
import { cn } from "../lib/utils";

interface WalletRowProps {
	className: string;
	amount: number;
	usdValue: number;
	formattedAmount: string;
}

export const WalletRow: FC<WalletRowProps> = (props) => {
	const {
		className = "",
		amount = 0,
		usdValue = 0,
		formattedAmount = "0.00000000",
	} = props;

	return (
		<div className={cn(className)}>
			<span>Amount: {formattedAmount}</span>
			<span>USD Value: ${usdValue.toFixed(2)}</span>
		</div>
	);
};
