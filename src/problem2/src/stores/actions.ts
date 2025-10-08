import type { Token } from "@/types";
import type { SwapButtonState } from "./types";

export const swapActions = {
	// Token Actions
	setFromToken: (token: Token) =>
		({ type: "SET_FROM_TOKEN", payload: token }) as const,

	setToToken: (token: Token) =>
		({ type: "SET_TO_TOKEN", payload: token }) as const,

	swapTokens: () => ({ type: "SWAP_TOKENS" }) as const,

	initializeTokens: (from: Token, to: Token) =>
		({ type: "INITIALIZE_TOKENS", payload: { from, to } }) as const,

	// Amount Actions
	setFromAmount: (amount: string) =>
		({ type: "SET_FROM_AMOUNT", payload: amount }) as const,

	setToAmount: (amount: string) =>
		({ type: "SET_TO_AMOUNT", payload: amount }) as const,

	resetAmounts: () => ({ type: "RESET_AMOUNTS" }) as const,

	// Swap State Actions
	setSwapState: (state: SwapButtonState) =>
		({ type: "SET_SWAP_STATE", payload: state }) as const,

	startSwap: () => ({ type: "START_SWAP" }) as const,

	swapSuccess: () => ({ type: "SWAP_SUCCESS" }) as const,

	swapError: (message: string) =>
		({ type: "SWAP_ERROR", payload: message }) as const,

	// Modal Actions
	openFromModal: () => ({ type: "OPEN_FROM_MODAL" }) as const,

	closeFromModal: () => ({ type: "CLOSE_FROM_MODAL" }) as const,

	openToModal: () => ({ type: "OPEN_TO_MODAL" }) as const,

	closeToModal: () => ({ type: "CLOSE_TO_MODAL" }) as const,

	openSuccessModal: () => ({ type: "OPEN_SUCCESS_MODAL" }) as const,

	closeSuccessModal: () => ({ type: "CLOSE_SUCCESS_MODAL" }) as const,

	openErrorModal: (message: string) =>
		({ type: "OPEN_ERROR_MODAL", payload: message }) as const,

	closeErrorModal: () => ({ type: "CLOSE_ERROR_MODAL" }) as const,
};
