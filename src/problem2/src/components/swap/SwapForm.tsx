import { CurrencyInput } from "@/components/swap/CurrencyInput";
import { ExchangeRateDisplay } from "@/components/swap/ExchangeRateDisplay";
import { ErrorState, SwapCardSkeleton } from "@/components/swap/LoadingStates";
import { SwapActionButton } from "@/components/swap/SwapActionButton";
import { SwapButton } from "@/components/swap/SwapButton";
import { TokenSelectorModal } from "@/components/swap/TokenSelectorModal";
import { TransactionErrorModal } from "@/components/swap/TransactionErrorModal";
import { TransactionSuccessModal } from "@/components/swap/TransactionSuccessModal";
import { useSwap } from "@/hooks/swap/useSwap";
import { useTokens } from "@/hooks/swap/useTokens";
import { motion } from "framer-motion";

export default function SwapForm() {
	const { data: tokens, isLoading, error: fetchError, refetch } = useTokens();

	const swap = useSwap(tokens);

	// Loading state
	if (isLoading) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-[#0F172A] to-[#1E293B] flex items-center justify-center p-2 xs:p-3 sm:p-4">
				<SwapCardSkeleton />
			</div>
		);
	}

	// Error state
	if (fetchError || !tokens || tokens.length === 0) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-[#0F172A] to-[#1E293B] flex items-center justify-center p-2 xs:p-3 sm:p-4">
				<ErrorState onRetry={() => refetch()} message={fetchError?.message} />
			</div>
		);
	}

	return (
		<div className="w-full min-h-screen bg-gradient-to-br from-[#0F172A] to-[#1E293B] flex items-center justify-center p-2 xs:p-3 sm:p-4">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className="w-full max-w-[480px]"
			>
				<div className="bg-[#1E293B]/80 backdrop-blur-xl rounded-lg xs:rounded-xl sm:rounded-2xl shadow-2xl border border-[#334155]/50 p-3 xs:p-4 sm:p-6">
					{/* Header */}
					<div className="flex items-center justify-between mb-3 xs:mb-4 sm:mb-6">
						<h1 className="text-lg xs:text-xl sm:text-2xl font-bold text-white">
							Swap Tokens
						</h1>
					</div>

					{/* From Input */}
					{swap.state.fromToken && (
						<CurrencyInput
							label="From"
							selectedToken={swap.state.fromToken}
							amount={swap.state.fromAmount}
							onAmountChange={swap.handleFromAmountChange}
							onTokenSelect={() => swap.dispatch(swap.actions.openFromModal())}
							usdValue={swap.fromUsdValue}
							disabled={swap.state.swapState === "loading"}
						/>
					)}

					{/* Swap Direction Button */}
					<SwapButton
						onClick={swap.handleSwapTokens}
						disabled={swap.state.swapState === "loading"}
					/>

					{/* To Input */}
					{swap.state.toToken && (
						<CurrencyInput
							label="To"
							selectedToken={swap.state.toToken}
							amount={swap.state.toAmount}
							onAmountChange={swap.handleToAmountChange}
							onTokenSelect={() => swap.dispatch(swap.actions.openToModal())}
							usdValue={swap.toUsdValue}
							disabled={swap.state.swapState === "loading"}
						/>
					)}

					{/* Exchange Rate Display */}
					{swap.state.fromAmount &&
						swap.state.toAmount &&
						swap.state.fromToken &&
						swap.state.toToken && (
							<motion.div
								initial={{ opacity: 0, height: 0 }}
								animate={{ opacity: 1, height: "auto" }}
								transition={{ duration: 0.3 }}
								className="mt-3 xs:mt-4"
							>
								<ExchangeRateDisplay
									fromSymbol={swap.state.fromToken.symbol}
									toSymbol={swap.state.toToken.symbol}
									rate={swap.exchangeRate}
									priceImpact="< 0.1%"
									route="Direct swap"
									lastUpdated="Just now"
								/>
							</motion.div>
						)}

					{/* Swap Action Button */}
					<div className="mt-4 xs:mt-5 sm:mt-6">
						<SwapActionButton
							state={swap.state.swapState}
							onClick={swap.executeSwap}
							disabledReason={swap.disabledReason}
						/>
					</div>
				</div>
			</motion.div>

			{/* Token Selector Modals */}
			{tokens && (
				<>
					<TokenSelectorModal
						isOpen={swap.state.isFromModalOpen}
						onClose={() => swap.dispatch(swap.actions.closeFromModal())}
						onSelectToken={swap.handleFromTokenSelect}
						tokens={tokens}
						selectedToken={swap.state.fromToken}
					/>

					<TokenSelectorModal
						isOpen={swap.state.isToModalOpen}
						onClose={() => swap.dispatch(swap.actions.closeToModal())}
						onSelectToken={swap.handleToTokenSelect}
						tokens={tokens}
						selectedToken={swap.state.toToken}
					/>
				</>
			)}

			{/* Success Modal */}
			{swap.state.fromToken && swap.state.toToken && (
				<TransactionSuccessModal
					isOpen={swap.state.showSuccessModal}
					onClose={swap.handleSuccessModalClose}
					fromToken={swap.state.fromToken}
					toToken={swap.state.toToken}
					fromAmount={swap.state.fromAmount}
					toAmount={swap.state.toAmount}
					exchangeRate={swap.exchangeRate}
				/>
			)}

			{/* Error Modal */}
			<TransactionErrorModal
				isOpen={swap.state.showErrorModal}
				onClose={() => swap.dispatch(swap.actions.closeErrorModal())}
				onRetry={swap.executeSwap}
				errorMessage={swap.state.errorMessage}
			/>
		</div>
	);
}
