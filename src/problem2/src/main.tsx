import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const reactRoot = document.getElementById("root")!;

createRoot(reactRoot).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
