"use client";

import type { Token } from "@/types";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CheckCircle2, Copy, ExternalLink, X } from "lucide-react";
import { useEffect, useState } from "react";

interface TransactionSuccessModalProps {
	isOpen: boolean;
	onClose: () => void;
	fromToken: Token;
	toToken: Token;
	fromAmount: string;
	toAmount: string;
	exchangeRate: number;
	transactionHash?: string;
}

export function TransactionSuccessModal({
	isOpen,
	onClose,
	fromToken,
	toToken,
	fromAmount,
	toAmount,
	exchangeRate,
	transactionHash = "0x7a9f...3c4d",
}: TransactionSuccessModalProps) {
	const [copied, setCopied] = useState(false);
	const [countdown, setCountdown] = useState(5);

	useEffect(() => {
		if (!isOpen) {
			setCountdown(5);
			return;
		}

		const timer = setInterval(() => {
			setCountdown((prev) => {
				if (prev <= 1) {
					onClose();
					return 0;
				}
				return prev - 1;
			});
		}, 1000);

		return () => clearInterval(timer);
	}, [isOpen, onClose]);

	const handleCopyHash = async () => {
		await navigator.clipboard.writeText(transactionHash);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	if (!isOpen) return null;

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
						className="fixed inset-0 bg-black/70 backdrop-blur-md z-50"
					/>

					{/* Modal */}
					<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
						<motion.div
							initial={{ opacity: 0, scale: 0.9, y: 20 }}
							animate={{ opacity: 1, scale: 1, y: 0 }}
							exit={{ opacity: 0, scale: 0.9, y: 20 }}
							transition={{ type: "spring", damping: 25, stiffness: 300 }}
							className="bg-[#1E293B] w-full max-w-[400px] rounded-2xl shadow-2xl border border-[#334155] overflow-hidden"
							onClick={(e) => e.stopPropagation()}
						>
							{/* Header with close button */}
							<div className="flex justify-end p-4 pb-0">
								<button
									onClick={onClose}
									className="text-[#94A3B8] hover:text-white transition-colors p-1 hover:bg-[#334155] rounded-lg"
								>
									<X className="w-5 h-5" />
								</button>
							</div>

							<div className="p-6 pt-2">
								{/* Success Icon with animation */}
								<motion.div
									initial={{ scale: 0 }}
									animate={{ scale: 1 }}
									transition={{
										type: "spring",
										damping: 15,
										stiffness: 300,
										delay: 0.1,
									}}
									className="flex justify-center mb-6"
								>
									<div className="relative">
										<motion.div
											initial={{ pathLength: 0 }}
											animate={{ pathLength: 1 }}
											transition={{ duration: 0.5, delay: 0.2 }}
											className="w-16 h-16"
										>
											<CheckCircle2
												className="w-16 h-16 text-green-500"
												strokeWidth={2}
											/>
										</motion.div>
										{/* Countdown ring */}
										<svg className="absolute inset-0 w-16 h-16 -rotate-90">
											<circle
												cx="32"
												cy="32"
												r="28"
												stroke="currentColor"
												strokeWidth="2"
												fill="none"
												className="text-green-500/20"
											/>
											<motion.circle
												cx="32"
												cy="32"
												r="28"
												stroke="currentColor"
												strokeWidth="2"
												fill="none"
												className="text-green-500"
												initial={{ pathLength: 1 }}
												animate={{ pathLength: 0 }}
												transition={{ duration: 5, ease: "linear" }}
												strokeDasharray="175.93"
												strokeLinecap="round"
											/>
										</svg>
									</div>
								</motion.div>

								{/* Heading */}
								<motion.div
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.3 }}
									className="text-center mb-6"
								>
									<h2 className="text-2xl font-bold text-white mb-2">
										Swap Successful!
									</h2>
									<p className="text-sm text-[#94A3B8]">
										Your transaction was completed
									</p>
								</motion.div>

								{/* Transaction Details */}
								<motion.div
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.4 }}
									className="bg-[#0F172A] rounded-xl p-4 mb-6 border border-[#334155]"
								>
									<div className="space-y-3">
										{/* From */}
										<motion.div
											initial={{ opacity: 0, x: -10 }}
											animate={{ opacity: 1, x: 0 }}
											transition={{ delay: 0.5 }}
											className="flex items-center justify-between"
										>
											<span className="text-sm text-[#94A3B8]">From</span>

											<span className="text-white font-medium">
												{fromAmount} {fromToken.symbol}
											</span>
										</motion.div>

										{/* To */}
										<motion.div
											initial={{ opacity: 0, x: -10 }}
											animate={{ opacity: 1, x: 0 }}
											transition={{ delay: 0.7 }}
											className="flex items-center justify-between"
										>
											<span className="text-sm text-[#94A3B8]">To</span>

											<span className="text-white font-medium">
												{toAmount} {toToken.symbol}
											</span>
										</motion.div>

										{/* Divider */}
										<div className="border-t border-[#334155] my-3" />

										{/* Exchange Rate */}
										<motion.div
											initial={{ opacity: 0, x: -10 }}
											animate={{ opacity: 1, x: 0 }}
											transition={{ delay: 0.8 }}
											className="flex items-center justify-between text-sm"
										>
											<span className="text-[#94A3B8]">Rate</span>
											<span className="text-white">
												1 {fromToken.symbol} = {exchangeRate.toFixed(6)}{" "}
												{toToken.symbol}
											</span>
										</motion.div>

										{/* Transaction Hash */}
										<motion.div
											initial={{ opacity: 0, x: -10 }}
											animate={{ opacity: 1, x: 0 }}
											transition={{ delay: 0.9 }}
											className="flex items-center justify-between text-sm"
										>
											<span className="text-[#94A3B8]">Transaction</span>
											<button
												onClick={handleCopyHash}
												className="flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors"
											>
												<span className="font-mono">{transactionHash}</span>
												{copied ? (
													<Check className="w-3 h-3" />
												) : (
													<Copy className="w-3 h-3" />
												)}
											</button>
										</motion.div>
									</div>
								</motion.div>

								{/* Actions */}
								<motion.div
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 1 }}
									className="space-y-3"
								>
									<button
										onClick={onClose}
										className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
									>
										Close {countdown > 0 && `(${countdown}s)`}
									</button>
									<button className="w-full flex items-center justify-center gap-2 text-[#94A3B8] hover:text-white transition-colors py-2">
										<span className="text-sm">View on Explorer</span>
										<ExternalLink className="w-4 h-4" />
									</button>
								</motion.div>
							</div>
						</motion.div>
					</div>
				</>
			)}
		</AnimatePresence>
	);
}
