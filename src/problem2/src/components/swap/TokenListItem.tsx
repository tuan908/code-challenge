import type { Token } from "@/types";
import { motion } from "framer-motion";
import { Check, TrendingDown, TrendingUp } from "lucide-react";
import { useState } from "react";

interface TokenListItemProps {
	token: Token;
	isSelected?: boolean;
	isDisabled?: boolean;
	onClick: () => void;
	showBalance?: boolean;
	balance?: number;
}

export function TokenListItem({
	token,
	isSelected = false,
	isDisabled = false,
	onClick,
	showBalance = false,
	balance,
}: TokenListItemProps) {
	const [imageLoaded, setImageLoaded] = useState(false);
	const [imageError, setImageError] = useState(false);

	const priceChange = token.change24h ?? 0;
	const isPositive = priceChange > 0;
	const isNegative = priceChange < 0;

	return (
		<motion.button
			onClick={onClick}
			disabled={isDisabled}
			whileHover={!isDisabled ? { scale: 1.01 } : {}}
			whileTap={!isDisabled ? { scale: 0.99 } : {}}
			className={`
        w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200
        ${isSelected ? "bg-[#334155] ring-2 ring-blue-500" : "bg-transparent hover:bg-[#1E293B]"}
        ${isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
      `}
		>
			{/* Token Icon */}
			<div className="relative w-8 h-8 flex-shrink-0">
				{!imageLoaded && !imageError && (
					<div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 animate-pulse" />
				)}
				{imageError ? (
					<div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
						{token.symbol.charAt(0)}
					</div>
				) : (
					<img
						src={token.icon || "/placeholder.svg"}
						alt={token.symbol}
						className={`w-8 h-8 rounded-full transition-opacity duration-200 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
						onLoad={() => setImageLoaded(true)}
						onError={() => setImageError(true)}
						loading="lazy"
					/>
				)}
			</div>

			{/* Token Info */}
			<div className="flex-1 text-left min-w-0">
				<div className="flex items-center gap-2">
					<span className="font-bold text-white text-base">{token.symbol}</span>
					{token.isPopular && (
						<span className="px-1.5 py-0.5 bg-blue-500/20 text-blue-400 text-[10px] font-semibold rounded uppercase">
							Popular
						</span>
					)}
				</div>
				<div className="text-sm text-[#94A3B8] truncate">{token.name}</div>
			</div>

			{/* Price Info */}
			<div className="text-right flex-shrink-0">
				<div className="text-sm text-white font-medium">
					$
					{token.price.toLocaleString("en-US", {
						minimumFractionDigits: 2,
						maximumFractionDigits: 2,
					})}
				</div>
				{priceChange !== 0 ? (
					<div
						className={`text-xs flex items-center gap-0.5 justify-end ${
							isPositive
								? "text-green-400"
								: isNegative
									? "text-red-400"
									: "text-[#64748B]"
						}`}
					>
						{isPositive && <TrendingUp className="w-3 h-3" />}
						{isNegative && <TrendingDown className="w-3 h-3" />}
						{isPositive && "+"}
						{priceChange.toFixed(2)}%
					</div>
				) : (
					<div className="text-xs text-[#64748B]">—</div>
				)}
				{showBalance && balance !== undefined && (
					<div className="text-xs text-[#64748B] mt-0.5">
						{balance.toFixed(4)}
					</div>
				)}
			</div>

			{/* Selected Indicator */}
			{isSelected && (
				<motion.div
					initial={{ scale: 0 }}
					animate={{ scale: 1 }}
					className="flex-shrink-0"
				>
					<Check className="w-5 h-5 text-blue-500" />
				</motion.div>
			)}
		</motion.button>
	);
}
