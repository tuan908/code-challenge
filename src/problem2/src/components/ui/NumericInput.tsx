import { Input } from "@/components/ui/input";
import { formatNumber, unformatValue } from "@/lib/format-number";
import type { ChangeEvent, ComponentProps } from "react";
import { useEffect, useState } from "react";

interface NumericInputProps
	extends Omit<ComponentProps<"input">, "onChange" | "value"> {
	value: string; // Raw numeric string, e.g. "1234567.89012345"
	onChange: (value: string) => void;
	allowNegative?: boolean;
	maxDecimals?: number; // Default: 8 (crypto friendly)
	minDecimals?: number; // Minimum decimals to show when formatting
	placeholder?: string;
}

/* ---------------- helpers -------------------------------------------------- */

const sanitizeDecimal = (value: string, allowNegative: boolean): string => {
	if (!value) return "";

	let sanitized = value.replace(/[^0-9.-]/g, "");

	sanitized = sanitized.replace(/(?!^)-/g, "");
	if (!allowNegative) sanitized = sanitized.replace(/-/g, "");

	const firstDot = sanitized.indexOf(".");
	if (firstDot !== -1) {
		const before = sanitized.slice(0, firstDot + 1);
		const after = sanitized.slice(firstDot + 1).replace(/\./g, "");
		sanitized = `${before}${after}`;
	}

	if (sanitized === "-0") return allowNegative ? "-0" : "0";
	if (sanitized === "-") return allowNegative ? "-" : "";

	return sanitized;
};

const clampDecimals = (value: string, maxDecimals: number): string => {
	if (maxDecimals < 0) return value;

	const dotIndex = value.indexOf(".");
	if (dotIndex === -1) return value;

	const whole = value.slice(0, dotIndex);
	const decimals = value.slice(dotIndex + 1);
	if (decimals.length <= maxDecimals) return value;

	return `${whole}.${decimals.slice(0, maxDecimals)}`;
};

/* ---------------- component ------------------------------------------------ */

export const NumericInput = ({
	value: controlledValue,
	onChange: onParentChange,
	allowNegative = false,
	maxDecimals = 8,
	minDecimals = 0,
	placeholder = "0.00",
	...props
}: NumericInputProps) => {
	const [displayValue, setDisplayValue] = useState(controlledValue);
	const [isFocused, setIsFocused] = useState(false);

	useEffect(() => {
		if (isFocused) return;

		const sanitized = sanitizeDecimal(controlledValue, allowNegative);
		const clamped = clampDecimals(sanitized, maxDecimals);
		const formatted = clamped
			? formatNumber(clamped, minDecimals, maxDecimals)
			: "";

		setDisplayValue(formatted);
	}, [controlledValue, isFocused, allowNegative, maxDecimals, minDecimals]);

	const emitChange = (raw: string) => {
		const sanitized = sanitizeDecimal(raw, allowNegative);
		const clamped = clampDecimals(sanitized, maxDecimals);
		setDisplayValue(clamped);
		onParentChange(clamped);
	};

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		const raw = unformatValue(event.target.value);
		emitChange(raw);
	};

	const handleFocus = () => {
		setIsFocused(true);
		const raw = unformatValue(displayValue);
		const sanitized = sanitizeDecimal(raw, allowNegative);
		setDisplayValue(sanitized);
	};

	const handleBlur = () => {
		setIsFocused(false);
		const sanitized = sanitizeDecimal(displayValue, allowNegative);
		const clamped = clampDecimals(sanitized, maxDecimals);
		const formatted = clamped
			? formatNumber(clamped, minDecimals, maxDecimals)
			: "";

		setDisplayValue(formatted);
		onParentChange(clamped);
	};

	return (
		<Input
			{...props}
			value={displayValue}
			onChange={handleChange}
			onFocus={handleFocus}
			onBlur={handleBlur}
			placeholder={placeholder}
			inputMode="decimal"
			autoComplete="off"
		/>
	);
};
