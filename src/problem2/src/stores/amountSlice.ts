import type { SwapAction, SwapState } from "./types";

// Amount Slice
export const amountSlice = (
	state: SwapState,
	action: SwapAction,
): SwapState => {
	switch (action.type) {
		case "SET_FROM_AMOUNT":
			return { ...state, fromAmount: action.payload };

		case "SET_TO_AMOUNT":
			return { ...state, toAmount: action.payload };

		case "RESET_AMOUNTS":
			return { ...state, fromAmount: "", toAmount: "" };

		default:
			return state;
	}
};
