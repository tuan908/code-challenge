import type { SwapAction, SwapState } from "./types";

export const modalSlice = (state: SwapState, action: SwapAction): SwapState => {
	switch (action.type) {
		case "OPEN_FROM_MODAL":
			return { ...state, isFromModalOpen: true };

		case "CLOSE_FROM_MODAL":
			return { ...state, isFromModalOpen: false };

		case "OPEN_TO_MODAL":
			return { ...state, isToModalOpen: true };

		case "CLOSE_TO_MODAL":
			return { ...state, isToModalOpen: false };

		case "OPEN_SUCCESS_MODAL":
			return { ...state, showSuccessModal: true };

		case "CLOSE_SUCCESS_MODAL":
			return { ...state, showSuccessModal: false };

		case "OPEN_ERROR_MODAL":
			return {
				...state,
				showErrorModal: true,
				errorMessage: action.payload,
			};

		case "CLOSE_ERROR_MODAL":
			return {
				...state,
				showErrorModal: false,
				errorMessage: "",
			};

		default:
			return state;
	}
};
