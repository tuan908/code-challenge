// hooks/swap/reducers/swapReducer.ts

import { amountSlice } from "./amountSlice";
import { modalSlice } from "./modalSlice";
import { swapStateSlice } from "./swapStateSlice";
import { tokenSlice } from "./tokenSlice";
import type { SwapAction, SwapState } from "./types";

export const initialSwapState: SwapState = {
	fromToken: null,
	toToken: null,
	fromAmount: "",
	toAmount: "",
	swapState: "disabled",
	isFromModalOpen: false,
	isToModalOpen: false,
	showSuccessModal: false,
	showErrorModal: false,
	errorMessage: "",
};

export function swapSlice(state: SwapState, action: SwapAction): SwapState {
	// Apply each slice reducer in sequence
	let newState = state;
	newState = tokenSlice(newState, action);
	newState = amountSlice(newState, action);
	newState = swapStateSlice(newState, action);
	newState = modalSlice(newState, action);

	return newState;
}
