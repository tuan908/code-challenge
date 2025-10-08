// hooks/swap/useSwap.ts

import {
	calculateExchangeRate,
	calculateFromAmount,
	calculateToAmount,
	calculateUsdValue,
	validateSwap,
} from "@/lib/utils";
import { initialSwapState, swapSlice } from "@/stores";
import { swapActions } from "@/stores/actions";
import type { Token } from "@/types";
import { useEffect, useReducer } from "react";

export function useSwap(tokens: Token[] | undefined) {
	const [state, dispatch] = useReducer(swapSlice, initialSwapState);

	useEffect(() => {
		if (tokens && tokens.length > 0 && !state.fromToken && !state.toToken) {
			const ethToken = tokens.find((t) => t.symbol === "ETH");
			const usdcToken = tokens.find((t) => t.symbol === "USDC");

			const from = ethToken || tokens[0];
			const to = usdcToken || tokens[1];

			dispatch(swapActions.initializeTokens(from, to));
		}
	}, [tokens, state.fromToken, state.toToken]);

	useEffect(() => {
		if (state.swapState === "loading") {
			return;
		}

		const validationError = validateSwap(
			state.fromToken,
			state.toToken,
			state.fromAmount,
		);

		dispatch(
			swapActions.setSwapState(validationError ? "disabled" : "default"),
		);
	}, [
		state.fromAmount,
		state.toAmount,
		state.fromToken,
		state.toToken,
		state.swapState,
	]);

	const getExchangeRate = () => {
		if (!state.fromToken || !state.toToken) return 0;
		return calculateExchangeRate(state.fromToken.price, state.toToken.price);
	};

	const getFromUsdValue = () => {
		if (!state.fromAmount || !state.fromToken) return 0;
		const numAmount = Number.parseFloat(state.fromAmount);
		if (Number.isNaN(numAmount)) return 0;
		return calculateUsdValue(numAmount, state.fromToken.price);
	};

	const getToUsdValue = () => {
		if (!state.toAmount || !state.toToken) return 0;
		const numAmount = Number.parseFloat(state.toAmount);
		if (Number.isNaN(numAmount)) return 0;
		return calculateUsdValue(numAmount, state.toToken.price);
	};

	const getDisabledReason = () => {
		return (
			validateSwap(state.fromToken, state.toToken, state.fromAmount) ||
			undefined
		);
	};

	function handleFromAmountChange(value: string) {
		dispatch(swapActions.setFromAmount(value));

		if (value && state.fromToken && state.toToken) {
			const numValue = Number.parseFloat(value);
			if (!Number.isNaN(numValue)) {
				const calculated = calculateToAmount(
					numValue,
					state.fromToken.price,
					state.toToken.price,
				);
				dispatch(swapActions.setToAmount(calculated.toFixed(8)));
			}
		} else {
			dispatch(swapActions.setToAmount(""));
		}
	}

	function handleToAmountChange(value: string) {
		dispatch(swapActions.setToAmount(value));

		if (value && state.fromToken && state.toToken) {
			const numValue = Number.parseFloat(value);
			if (!Number.isNaN(numValue)) {
				const calculated = calculateFromAmount(
					numValue,
					state.fromToken.price,
					state.toToken.price,
				);
				dispatch(swapActions.setFromAmount(calculated.toFixed(8)));
			}
		} else {
			dispatch(swapActions.setFromAmount(""));
		}
	}

	function handleSwapTokens() {
		dispatch(swapActions.swapTokens());

		// Recalculate amounts after swapping tokens
		if (state.fromAmount && state.toToken && state.fromToken) {
			const numValue = Number.parseFloat(state.fromAmount);
			if (!Number.isNaN(numValue)) {
				const calculated = calculateToAmount(
					numValue,
					state.toToken.price,
					state.fromToken.price,
				);
				dispatch(swapActions.setToAmount(calculated.toFixed(8)));
			}
		}
	}

	function handleFromTokenSelect(token: Token) {
		dispatch(swapActions.setFromToken(token));
		dispatch(swapActions.closeFromModal());

		if (state.fromAmount && state.toToken) {
			const numValue = Number.parseFloat(state.fromAmount);
			if (!Number.isNaN(numValue)) {
				const calculated = calculateToAmount(
					numValue,
					token.price,
					state.toToken.price,
				);
				dispatch(swapActions.setToAmount(calculated.toFixed(8)));
			}
		}
	}

	function handleToTokenSelect(token: Token) {
		dispatch(swapActions.setToToken(token));
		dispatch(swapActions.closeToModal());

		if (state.fromAmount && state.fromToken) {
			const numValue = Number.parseFloat(state.fromAmount);
			if (!Number.isNaN(numValue)) {
				const calculated = calculateToAmount(
					numValue,
					state.fromToken.price,
					token.price,
				);
				dispatch(swapActions.setToAmount(calculated.toFixed(8)));
			}
		}
	}

	function handleSuccessModalClose() {
		dispatch(swapActions.closeSuccessModal());
		dispatch(swapActions.resetAmounts());
	}

	async function executeSwap() {
		dispatch(swapActions.startSwap());

		try {
			// Simulate network delay
			await new Promise((resolve) => setTimeout(resolve, 2000));

			// 80% success rate for demo
			const success = Math.random() > 0.2;

			if (success) {
				dispatch(swapActions.swapSuccess());
				dispatch(swapActions.openSuccessModal());
			} else {
				const errorMsg =
					"Transaction failed due to network congestion. Please try again.";
				dispatch(swapActions.swapError(errorMsg));
				dispatch(swapActions.openErrorModal(errorMsg));
			}
		} catch (error) {
			const errorMsg =
				error instanceof Error
					? error.message
					: "An unexpected error occurred. Please try again.";
			dispatch(swapActions.swapError(errorMsg));
			dispatch(swapActions.openErrorModal(errorMsg));
		}
	}

	return {
		// State
		state,

		// Computed
		exchangeRate: getExchangeRate(),
		fromUsdValue: getFromUsdValue(),
		toUsdValue: getToUsdValue(),
		disabledReason: getDisabledReason(),

		// Handlers
		handleFromAmountChange,
		handleToAmountChange,
		handleSwapTokens,
		handleFromTokenSelect,
		handleToTokenSelect,
		handleSuccessModalClose,
		executeSwap,

		// Direct dispatch for simple actions
		dispatch,
		actions: swapActions,
	};
}
