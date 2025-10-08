import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowDownUp } from "lucide-react";

interface SwapButtonProps {
	onClick: () => void;
	disabled?: boolean;
}

export function SwapButton({ onClick, disabled = false }: SwapButtonProps) {
	return (
		<div className="my-3 xs:my-4 flex justify-center relative z-10">
			<motion.button
				onClick={onClick}
				disabled={disabled}
				whileHover={disabled ? {} : { scale: 1.05, rotate: 180 }}
				whileTap={disabled ? {} : { scale: 0.95 }}
				transition={{
					type: "spring",
					stiffness: 300,
					damping: 20,
				}}
				className={cn(
					`w-10 h-10 xs:w-12 xs:h-12 rounded-full bg-[#1E293B] border-2 border-[#334155] flex items-center justify-center transition-all duration-300 ease-in-out`,
					`focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#0F172A]`,
					disabled
						? "opacity-50 cursor-not-allowed"
						: "hover:bg-[#3B82F6] hover:border-[#3B82F6] cursor-pointer",
				)}
				aria-label="Swap currencies"
			>
				<motion.div
					animate={disabled ? {} : { rotate: [0, 360] }}
					transition={{
						duration: 2,
						repeat: Number.POSITIVE_INFINITY,
						ease: "linear",
						repeatDelay: 3,
					}}
				>
					<ArrowDownUp
						className={cn(
							`w-4 h-4 xs:w-5 xs:h-5 transition-colors duration-300`,
							disabled
								? "text-gray-500"
								: "text-[#3B82F6] group-hover:text-white",
						)}
						style={{
							transition: "color 300ms ease-in-out",
						}}
					/>
				</motion.div>
			</motion.button>
		</div>
	);
}
