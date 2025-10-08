import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

type SwapButtonState = "default" | "disabled" | "loading";

interface SwapActionButtonProps {
	state: SwapButtonState;
	onClick: () => void;
	disabledReason?: string;
}

export function SwapActionButton({
	state,
	onClick,
	disabledReason,
}: SwapActionButtonProps) {
	const getButtonConfig = () => {
		switch (state) {
			case "loading":
				return {
					bg: "bg-gradient-to-r from-[#3B82F6] to-[#2563EB]",
					text: "Swapping...",
					icon: <Loader2 className="w-5 h-5 animate-spin" />,
					disabled: true,
					cursor: "cursor-not-allowed",
				};
			case "disabled":
				return {
					bg: "bg-[#374151]",
					text: disabledReason || "Enter an amount",
					icon: null,
					disabled: true,
					cursor: "cursor-not-allowed",
				};
			default:
				return {
					bg: "bg-gradient-to-r from-[#3B82F6] to-[#2563EB]",
					text: "Swap Tokens",
					icon: null,
					disabled: false,
					cursor: "cursor-pointer",
				};
		}
	};

	const config = getButtonConfig();

	return (
		<motion.button
			onClick={config.disabled ? undefined : onClick}
			disabled={config.disabled}
			whileHover={config.disabled ? {} : { scale: 1.02 }}
			whileTap={config.disabled ? {} : { scale: 0.98 }}
			className={cn(
				`w-full h-14 sm:h-16 rounded-xl sm:rounded-2xl font-bold text-white text-base sm:text-lg`,
				`transition-all duration-300`,
				`focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#1E293B] relative overflow-hidden disabled:opacity-60`,
				config.bg,
				config.cursor,
				state === "default" &&
					"shadow-lg hover:shadow-xl hover:shadow-blue-500/30",
				state === "disabled" && "text-[#6B7280]",
			)}
			aria-label={config.text}
			aria-disabled={config.disabled}
		>
			{/* Ripple effect on click */}
			{state === "default" && (
				<motion.span
					className="absolute inset-0 bg-white/20"
					initial={{ scale: 0, opacity: 1 }}
					whileTap={{ scale: 2, opacity: 0 }}
					transition={{ duration: 0.5 }}
				/>
			)}

			<span className="flex items-center justify-center gap-2 relative z-10">
				{config.icon}
				{config.text}
			</span>

			{/* Pulsing animation for loading state */}
			{state === "loading" && (
				<motion.div
					className="absolute inset-0 bg-white/10"
					animate={{ opacity: [0.5, 0.2, 0.5] }}
					transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
				/>
			)}
		</motion.button>
	);
}
