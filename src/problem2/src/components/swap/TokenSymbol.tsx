import { getIconUrl } from "@/services/tokenService";
import { ChevronDown } from "lucide-react";
import type { FC } from "react";

interface TokenSymbolProps {
	symbol: string;
}

export const TokenSymbol: FC<TokenSymbolProps> = ({ symbol }) => {
	return (
		<>
			<div className="relative w-6 h-6 sm:w-7 sm:h-7 shrink-0">
				<img
					src={getIconUrl(symbol)}
					alt={`${symbol} logo`}
					className="w-full h-full rounded-full object-cover"
					loading="lazy"
					onError={(e) => {
						const target = e.currentTarget;
						target.onerror = null; // Prevent infinite loop
						target.src = `https://ui-avatars.com/api/?name=${symbol}&background=3B82F6&color=fff&size=32&bold=true`;
					}}
				/>
			</div>
			<span className="font-bold text-base sm:text-lg whitespace-nowrap">
				{symbol}
			</span>
			<ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#94A3B8] transition-transform group-hover:translate-y-0.5" />
		</>
	);
};
