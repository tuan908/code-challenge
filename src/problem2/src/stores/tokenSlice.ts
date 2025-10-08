import type { SwapAction, SwapState } from "./types";

// Token Slice
export const tokenSlice = (state: SwapState, action: SwapAction): SwapState => {
	switch (action.type) {
		case "SET_FROM_TOKEN":
			return { ...state, fromToken: action.payload };

		case "SET_TO_TOKEN":
			return { ...state, toToken: action.payload };

		case "SWAP_TOKENS":
			return {
				...state,
				fromToken: state.toToken,
				toToken: state.fromToken,
			};

		case "INITIALIZE_TOKENS":
			return {
				...state,
				fromToken: action.payload.from,
				toToken: action.payload.to,
			};

		default:
			return state;
	}
};
