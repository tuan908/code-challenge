import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ExternalLink, X } from "lucide-react";
import { useEffect } from "react";

interface TransactionErrorModalProps {
	isOpen: boolean;
	onClose: () => void;
	onRetry: () => void;
	errorMessage?: string;
}

export function TransactionErrorModal({
	isOpen,
	onClose,
	onRetry,
	errorMessage = "Transaction failed. Please try again.",
}: TransactionErrorModalProps) {
	// Prevent body scroll when modal is open
	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "unset";
		}
		return () => {
			document.body.style.overflow = "unset";
		};
	}, [isOpen]);

	// Close on ESC key
	useEffect(() => {
		const handleEsc = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
		};
		if (isOpen) {
			window.addEventListener("keydown", handleEsc);
		}
		return () => window.removeEventListener("keydown", handleEsc);
	}, [isOpen, onClose]);

	return (
		<AnimatePresence>
			{isOpen && (
				<>
					{/* Backdrop */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={onClose}
						className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
						aria-hidden="true"
					/>

					{/* Modal */}
					<div className="fixed inset-0 flex items-center justify-center z-50 p-4">
						<motion.div
							initial={{ opacity: 0, scale: 0.95, y: 20 }}
							animate={{ opacity: 1, scale: 1, y: 0 }}
							exit={{ opacity: 0, scale: 0.95, y: 20 }}
							transition={{ type: "spring", duration: 0.5 }}
							className="bg-[#1E293B] rounded-2xl shadow-2xl border border-[#334155] w-full max-w-md overflow-hidden"
							role="dialog"
							aria-modal="true"
							aria-labelledby="error-modal-title"
						>
							{/* Close Button */}
							<button
								onClick={onClose}
								className="absolute top-4 right-4 text-[#94A3B8] hover:text-white transition-colors z-10"
								aria-label="Close modal"
							>
								<X className="w-6 h-6" />
							</button>

							{/* Content */}
							<div className="p-6 sm:p-8 text-center">
								{/* Error Icon with Animation */}
								<motion.div
									initial={{ scale: 0 }}
									animate={{ scale: 1 }}
									transition={{
										type: "spring",
										stiffness: 200,
										damping: 15,
										delay: 0.1,
									}}
									className="mx-auto w-16 h-16 sm:w-20 sm:h-20 mb-4 sm:mb-6 relative"
								>
									<div className="absolute inset-0 bg-[#EF4444]/20 rounded-full animate-pulse" />
									<div className="absolute inset-0 flex items-center justify-center">
										<AlertTriangle className="w-10 h-10 sm:w-12 sm:h-12 text-[#EF4444]" />
									</div>
								</motion.div>

								{/* Title */}
								<motion.h2
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.2 }}
									id="error-modal-title"
									className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3"
								>
									Transaction Failed
								</motion.h2>

								{/* Message */}
								<motion.p
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.3 }}
									className="text-sm sm:text-base text-[#94A3B8] mb-6 sm:mb-8"
								>
									{errorMessage}
								</motion.p>

								{/* Error Details (Optional) */}
								<motion.div
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.4 }}
									className="bg-[#0F172A]/50 rounded-lg p-4 mb-6 text-left"
								>
									<p className="text-xs sm:text-sm text-[#94A3B8] mb-2">
										Common reasons:
									</p>
									<ul className="text-xs sm:text-sm text-[#94A3B8] space-y-1 list-disc list-inside">
										<li>Insufficient gas fees</li>
										<li>Network congestion</li>
										<li>Slippage tolerance too low</li>
										<li>Transaction timeout</li>
									</ul>
								</motion.div>

								{/* Actions */}
								<motion.div
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.5 }}
									className="space-y-3"
								>
									<Button
										onClick={() => {
											onClose();
											onRetry();
										}}
										className="w-full h-12 sm:h-14 bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-xl"
									>
										Try Again
									</Button>

									<Button
										onClick={onClose}
										variant="outline"
										className="w-full h-12 sm:h-14 border-[#334155] text-black hover:bg-[#334155] rounded-xl transition-all"
									>
										Close
									</Button>
								</motion.div>

								{/* Support Link */}
								<motion.div
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									transition={{ delay: 0.6 }}
									className="mt-6 pt-6 border-t border-[#334155]"
								>
									<a
										href="#"
										className="text-sm text-[#3B82F6] hover:text-[#60A5FA] transition-colors inline-flex items-center gap-1"
									>
										Need help? Contact support
										<ExternalLink className="w-3 h-3" />
									</a>
								</motion.div>
							</div>
						</motion.div>
					</div>
				</>
			)}
		</AnimatePresence>
	);
}
