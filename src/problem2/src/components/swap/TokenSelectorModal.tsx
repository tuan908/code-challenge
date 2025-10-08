import type { Token } from "@/types";
import { useVirtualizer } from "@tanstack/react-virtual";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EmptyTokenState, TokenListSkeleton } from "./LoadingStates";
import { TokenListItem } from "./TokenListItem";

interface TokenSelectorModalProps {
	isOpen: boolean;
	onClose: () => void;
	onSelectToken: (token: Token) => void;
	tokens: Token[];
	isLoading?: boolean;
	selectedToken?: Token | null;
}

export function TokenSelectorModal({
	isOpen,
	onClose,
	onSelectToken,
	tokens,
	isLoading = false,
	selectedToken,
}: TokenSelectorModalProps) {
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedIndex, setSelectedIndex] = useState(0);
	const parentRef = useRef<HTMLDivElement>(null);

	const popularTokens = tokens.filter((token) => token.isPopular);
	const filteredTokens = tokens.filter(
		(token) =>
			token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
			token.name.toLowerCase().includes(searchQuery.toLowerCase()),
	);

	const virtualizer = useVirtualizer({
		count: filteredTokens.length,
		getScrollElement: () => parentRef.current,
		estimateSize: () => 64,
		overscan: 5,
	});

	// Reset search when modal opens
	useEffect(() => {
		if (isOpen) {
			setSearchQuery("");
			setSelectedIndex(0);
		}
	}, [isOpen]);

	// Keyboard navigation
	useEffect(() => {
		if (!isOpen) return;

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				onClose();
			} else if (e.key === "ArrowDown") {
				e.preventDefault();
				setSelectedIndex((prev) =>
					Math.min(prev + 1, filteredTokens.length - 1),
				);
			} else if (e.key === "ArrowUp") {
				e.preventDefault();
				setSelectedIndex((prev) => Math.max(prev - 1, 0));
			} else if (e.key === "Enter" && filteredTokens[selectedIndex]) {
				e.preventDefault();
				handleSelectToken(filteredTokens[selectedIndex]);
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [isOpen, selectedIndex, filteredTokens, onClose]);

	const handleSelectToken = (token: Token) => {
		onSelectToken(token);
		onClose();
	};

	const handleClearFilters = () => {
		setSearchQuery("");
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
						className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
					/>

					{/* Modal */}
					<div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
						<motion.div
							initial={{ opacity: 0, y: "100%", scale: 1 }}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{ opacity: 0, y: "100%", scale: 1 }}
							transition={{ type: "spring", damping: 30, stiffness: 300 }}
							className="bg-[#1E293B] w-full sm:w-[400px] h-[90vh] sm:h-auto sm:max-h-[600px] sm:rounded-2xl rounded-t-2xl shadow-2xl border-t sm:border border-[#334155] flex flex-col"
							onClick={(e) => e.stopPropagation()}
						>
							{/* Header */}
							<div className="p-4 border-b border-[#334155] flex-shrink-0">
								<div className="flex items-center justify-between mb-4">
									<h2 className="text-lg font-bold text-white">
										Select a token
									</h2>
									<button
										onClick={onClose}
										className="text-[#94A3B8] hover:text-white transition-colors p-1 hover:bg-[#334155] rounded-lg min-h-[44px] min-w-[44px] flex items-center justify-center sm:min-h-0 sm:min-w-0"
									>
										<X className="w-5 h-5" />
									</button>
								</div>

								{/* Search Input */}
								<div className="relative">
									<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
									<input
										type="text"
										value={searchQuery}
										onChange={(e) => setSearchQuery(e.target.value)}
										placeholder="Search name or symbol"
										autoFocus
										className="w-full bg-[#0F172A] border border-[#334155] rounded-lg pl-10 pr-4 py-3 sm:py-2.5 text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-base"
									/>
								</div>
							</div>

							{/* Token List */}
							<div ref={parentRef} className="flex-1 overflow-y-auto">
								{isLoading ? (
									<div className="p-4">
										<TokenListSkeleton />
									</div>
								) : (
									<>
										{/* Popular Tokens */}
										{!searchQuery && popularTokens.length > 0 && (
											<div className="p-4">
												<h3 className="text-xs font-semibold text-[#94A3B8] uppercase mb-2">
													Popular
												</h3>
												<div className="space-y-1">
													{popularTokens.map((token) => (
														<TokenListItem
															key={token.symbol}
															token={token}
															isSelected={
																selectedToken?.symbol === token.symbol
															}
															onClick={() => handleSelectToken(token)}
														/>
													))}
												</div>
											</div>
										)}

										{/* Divider */}
										{!searchQuery && popularTokens.length > 0 && (
											<div className="border-t border-[#334155]" />
										)}

										{/* All Tokens - Virtualized */}
										<div className="p-4">
											{!searchQuery && (
												<h3 className="text-xs font-semibold text-[#94A3B8] uppercase mb-2">
													All Tokens
												</h3>
											)}
											{filteredTokens.length > 0 ? (
												<div
													style={{
														height: `${virtualizer.getTotalSize()}px`,
														width: "100%",
														position: "relative",
													}}
												>
													{virtualizer.getVirtualItems().map((virtualItem) => {
														const token = filteredTokens[virtualItem.index];
														return (
															<div
																key={virtualItem.key}
																style={{
																	position: "absolute",
																	top: 0,
																	left: 0,
																	width: "100%",
																	transform: `translateY(${virtualItem.start}px)`,
																}}
															>
																<TokenListItem
																	token={token}
																	isSelected={
																		selectedToken?.symbol === token.symbol
																	}
																	onClick={() => handleSelectToken(token)}
																/>
															</div>
														);
													})}
												</div>
											) : (
												<EmptyTokenState
													onClearFilters={
														searchQuery ? handleClearFilters : undefined
													}
												/>
											)}
										</div>
									</>
								)}
							</div>
						</motion.div>
					</div>
				</>
			)}
		</AnimatePresence>
	);
}
