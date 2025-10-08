import { QueryClientProvider } from "@tanstack/react-query";
import { lazy } from "react";
import { makeQueryClient } from "./lib/make-query-client";

const SwapForm = lazy(() => import("./components/swap/SwapForm"));

function App() {
	return (
		<>
			<QueryClientProvider client={makeQueryClient()}>
				<SwapForm />
			</QueryClientProvider>
		</>
	);
}

export default App;
