import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { Token } from "@/types";
import { ChevronDown } from "lucide-react";
import { useCallback, useState } from "react";
import { Label } from "../ui/label";
import { TokenSymbol } from "./TokenSymbol";

interface CurrencyInputProps {
	label: string;
	selectedToken: Token | null;
	amount: string;
	onAmountChange: (value: string) => void;
	onTokenSelect: () => void;
	usdValue: number;
	disabled?: boolean;
}

export function CurrencyInput({
	label,
	selectedToken,
	amount,
	onAmountChange,
	onTokenSelect,
	usdValue,
	disabled = false,
}: CurrencyInputProps) {
	const [isFocused, setIsFocused] = useState(false);

	const handleAmountChange = useCallback(
		(value: string) => {
			// Allow empty string
			if (value === "") {
				onAmountChange("");
				return;
			}

			// Only allow numbers and one decimal point
			// Also prevent multiple leading zeros
			const regex = /^(?!0\d)\d*\.?\d*$/;
			if (regex.test(value)) {
				onAmountChange(value);
			}
		},
		[onAmountChange],
	);

	const formatUsdValue = useCallback(() => {
		if (usdValue < 0.01 && usdValue > 0) {
			return "< $0.01";
		}
		return `$${usdValue.toLocaleString(undefined, {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
		})}`;
	}, [usdValue]);

	return (
		<div
			className={cn(
				`rounded-lg xs:rounded-xl sm:rounded-2xl bg-[#1E293B] p-3 xs:p-4 sm:p-5 transition-all duration-200`,
				isFocused && "ring-2 ring-[#3B82F6]/50 shadow-lg shadow-[#3B82F6]/10",
				disabled && "opacity-50 pointer-events-none",
			)}
		>
			{/* Label & Balance */}
			<div className="flex items-center justify-between mb-2 xs:mb-3">
				<Label className="text-sm font-medium text-[#94A3B8] uppercase tracking-wide">
					{label}
				</Label>
			</div>

			{/* Main Input Area */}
			<div className="flex items-center gap-2 sm:gap-3">
				{/* LEFT: Amount Input */}
				<div className="flex-1 min-w-0">
					<Input
						type="text"
						inputMode="decimal"
						placeholder="0.00"
						value={amount}
						onChange={(e) => handleAmountChange(e.target.value)}
						onFocus={() => setIsFocused(true)}
						onBlur={() => setIsFocused(false)}
						disabled={disabled}
						aria-label={`Enter ${label.toLowerCase()} amount`}
						className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold bg-transparent border-none text-white placeholder:text-[#475569] focus-visible:ring-0 focus-visible:ring-offset-0 p-0 h-auto disabled:cursor-not-allowed"
						autoComplete="off"
						spellCheck="false"
					/>
				</div>

				{/* RIGHT: Token Selector */}
				<Button
					type="button"
					onClick={onTokenSelect}
					disabled={disabled}
					aria-label={
						selectedToken
							? `Change token from ${selectedToken.symbol}`
							: "Select a token"
					}
					className="flex items-center gap-2 sm:gap-2.5 bg-[#0F172A] hover:bg-[#334155] active:bg-[#475569] text-white rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2.5 sm:py-3 h-auto min-h-[44px] transition-all duration-200 border-2 border-[#334155] hover:border-[#475569] focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E293B] shrink-0 disabled:cursor-not-allowed disabled:opacity-50"
				>
					{selectedToken ? (
						<TokenSymbol symbol={selectedToken.symbol} />
					) : (
						<>
							<span className="font-semibold text-sm sm:text-base">
								Select token
							</span>
							<ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#94A3B8]" />
						</>
					)}
				</Button>
			</div>

			{/* USD Value */}
			{amount && selectedToken && usdValue > 0 && (
				<div className="mt-2 xs:mt-2.5 sm:mt-3">
					<div className="text-right">
						<span className="text-sm sm:text-base text-[#94A3B8] font-medium">
							≈ {formatUsdValue()}
						</span>
					</div>
				</div>
			)}
		</div>
	);
}
