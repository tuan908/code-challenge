import type { Token } from "@/types";

export type SwapButtonState = "default" | "disabled" | "loading";

export interface SwapState {
	// Tokens
	fromToken: Token | null;
	toToken: Token | null;

	// Amounts
	fromAmount: string;
	toAmount: string;

	// UI State
	swapState: SwapButtonState;

	// Modals
	isFromModalOpen: boolean;
	isToModalOpen: boolean;
	showSuccessModal: boolean;
	showErrorModal: boolean;
	errorMessage: string;
}

export type SwapAction =
	// Token Actions
	| { type: "SET_FROM_TOKEN"; payload: Token }
	| { type: "SET_TO_TOKEN"; payload: Token }
	| { type: "SWAP_TOKENS" }
	| { type: "INITIALIZE_TOKENS"; payload: { from: Token; to: Token } }

	// Amount Actions
	| { type: "SET_FROM_AMOUNT"; payload: string }
	| { type: "SET_TO_AMOUNT"; payload: string }
	| { type: "RESET_AMOUNTS" }

	// Swap State Actions
	| { type: "SET_SWAP_STATE"; payload: SwapButtonState }
	| { type: "START_SWAP" }
	| { type: "SWAP_SUCCESS" }
	| { type: "SWAP_ERROR"; payload: string }

	// Modal Actions
	| { type: "OPEN_FROM_MODAL" }
	| { type: "CLOSE_FROM_MODAL" }
	| { type: "OPEN_TO_MODAL" }
	| { type: "CLOSE_TO_MODAL" }
	| { type: "OPEN_SUCCESS_MODAL" }
	| { type: "CLOSE_SUCCESS_MODAL" }
	| { type: "OPEN_ERROR_MODAL"; payload: string }
	| { type: "CLOSE_ERROR_MODAL" };
