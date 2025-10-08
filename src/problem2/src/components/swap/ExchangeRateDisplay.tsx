import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Zap } from "lucide-react";
import { useState } from "react";

interface ExchangeRateDisplayProps {
	fromSymbol: string;
	toSymbol: string;
	rate: number;
	isLoading?: boolean;
	error?: boolean;
	priceImpact?: string;
	route?: string;
	lastUpdated?: string;
}

export function ExchangeRateDisplay({
	fromSymbol,
	toSymbol,
	rate,
	isLoading = false,
	error = false,
}: ExchangeRateDisplayProps) {
	const [isFlipped, setIsFlipped] = useState(false);

	const displayRate = isFlipped ? (1 / rate).toFixed(6) : rate.toFixed(6);
	const displayFrom = isFlipped ? toSymbol : fromSymbol;
	const displayTo = isFlipped ? fromSymbol : toSymbol;

	if (isLoading) {
		return (
			<div className="flex justify-center items-center py-2">
				<div className="bg-[#1E293B] border border-[#334155] rounded-lg px-4 py-2 w-64">
					<div className="h-4 bg-[#334155] rounded animate-pulse" />
				</div>
			</div>
		);
	}

	return (
		<div className="flex justify-center items-center py-2 relative">
			<motion.div
				className={`
          bg-[#1E293B] border rounded-lg px-4 py-2
          ${error ? "border-red-500" : "border-[#334155]"}
          cursor-pointer hover:bg-[#1a2332] transition-colors duration-200
          relative
        `}
				onClick={() => setIsFlipped(!isFlipped)}
				whileHover={{ scale: 1.02 }}
				whileTap={{ scale: 0.98 }}
			>
				<div className="flex items-center gap-2">
					{error ? (
						<AlertCircle className="w-4 h-4 text-red-500" />
					) : (
						<Zap className="w-4 h-4 text-yellow-400" />
					)}

					<AnimatePresence mode="wait">
						<motion.span
							key={`${displayFrom}-${displayTo}-${displayRate}`}
							initial={{ opacity: 0, y: -10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: 10 }}
							transition={{ duration: 0.2 }}
							className={`text-sm ${error ? "text-red-400" : "text-[#94A3B8]"}`}
						>
							1 <span className="font-bold text-[#F1F5F9]">{displayFrom}</span>{" "}
							= <span className="font-bold text-[#F1F5F9]">{displayRate}</span>{" "}
							{displayTo}
						</motion.span>
					</AnimatePresence>
				</div>
			</motion.div>
		</div>
	);
}
