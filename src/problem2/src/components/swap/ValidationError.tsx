import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle } from "lucide-react";

interface ValidationErrorProps {
	message: string;
	show: boolean;
}

export function ValidationError({ message, show }: ValidationErrorProps) {
	return (
		<AnimatePresence>
			{show && (
				<motion.div
					initial={{ opacity: 0, y: -10 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: -10 }}
					transition={{ duration: 0.2 }}
					className="flex items-center gap-2 mt-2 text-red-400 text-xs"
					role="alert"
				>
					<AlertCircle className="w-3 h-3 flex-shrink-0" />
					<span>{message}</span>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
