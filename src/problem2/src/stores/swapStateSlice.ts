import type { SwapAction, SwapState } from "./types";

export const swapStateSlice = (
	state: SwapState,
	action: SwapAction,
): SwapState => {
	switch (action.type) {
		case "SET_SWAP_STATE":
			return { ...state, swapState: action.payload };

		case "START_SWAP":
			return { ...state, swapState: "loading" };

		case "SWAP_SUCCESS":
			return { ...state, swapState: "default" };

		case "SWAP_ERROR":
			return { ...state, swapState: "default" };

		default:
			return state;
	}
};
