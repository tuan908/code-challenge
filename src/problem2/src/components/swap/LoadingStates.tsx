import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw, Search } from "lucide-react";

export function SwapCardSkeleton() {
	return (
		<div className="w-full max-w-[480px] bg-[#1E293B]/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-[#334155]/50 p-6">
			<div className="h-8 w-32 bg-[#334155] rounded-lg animate-pulse mb-6" />

			{/* From Input Skeleton */}
			<div className="rounded-xl bg-[#0F172A] p-4 mb-4">
				<div className="h-4 w-12 bg-[#334155] rounded animate-pulse mb-3" />
				<div className="flex items-center gap-3">
					<div className="h-10 w-32 bg-[#334155] rounded-lg animate-pulse" />
					<div className="flex-1 flex flex-col items-end gap-2">
						<div className="h-8 w-24 bg-[#334155] rounded animate-pulse" />
						<div className="h-4 w-16 bg-[#334155] rounded animate-pulse" />
					</div>
				</div>
			</div>

			{/* Swap Button Skeleton */}
			<div className="flex justify-center -my-2 relative z-10">
				<div className="w-12 h-12 bg-[#334155] rounded-full animate-pulse" />
			</div>

			{/* To Input Skeleton */}
			<div className="rounded-xl bg-[#0F172A] p-4 mb-4">
				<div className="h-4 w-12 bg-[#334155] rounded animate-pulse mb-3" />
				<div className="flex items-center gap-3">
					<div className="h-10 w-32 bg-[#334155] rounded-lg animate-pulse" />
					<div className="flex-1 flex flex-col items-end gap-2">
						<div className="h-8 w-24 bg-[#334155] rounded animate-pulse" />
						<div className="h-4 w-16 bg-[#334155] rounded animate-pulse" />
					</div>
				</div>
			</div>

			{/* Action Button Skeleton */}
			<div className="h-14 w-full bg-[#334155] rounded-xl animate-pulse mt-6" />
		</div>
	);
}

// Price Loading Skeleton
export function PriceSkeleton() {
	return <div className="h-4 w-16 bg-[#334155] rounded animate-pulse" />;
}

// Token List Loading Skeleton
export function TokenListSkeleton({ count = 8 }: { count?: number }) {
	return (
		<div className="space-y-1">
			{Array.from({ length: count }).map((_, i) => (
				<div key={i} className="flex items-center gap-3 p-3 rounded-lg">
					<div className="w-8 h-8 bg-[#334155] rounded-full animate-pulse" />
					<div className="flex-1 space-y-2">
						<div className="h-4 w-16 bg-[#334155] rounded animate-pulse" />
						<div className="h-3 w-24 bg-[#334155] rounded animate-pulse" />
					</div>
					<div className="space-y-2 text-right">
						<div className="h-4 w-20 bg-[#334155] rounded animate-pulse ml-auto" />
						<div className="h-3 w-12 bg-[#334155] rounded animate-pulse ml-auto" />
					</div>
				</div>
			))}
		</div>
	);
}

// Empty State - No Tokens Found
export function EmptyTokenState({
	onClearFilters,
}: {
	onClearFilters?: () => void;
}) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			className="flex flex-col items-center justify-center py-12 px-4 text-center"
		>
			<div className="relative mb-4">
				<Search className="w-16 h-16 text-[#64748B]" />
				<div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
					✕
				</div>
			</div>
			<h3 className="text-lg font-semibold text-white mb-2">No tokens found</h3>
			<p className="text-sm text-[#94A3B8] mb-4">Try adjusting your search</p>
			{onClearFilters && (
				<button
					onClick={onClearFilters}
					className="px-4 py-2 bg-[#334155] hover:bg-[#475569] text-white rounded-lg transition-colors text-sm font-medium"
				>
					Clear filters
				</button>
			)}
		</motion.div>
	);
}

// Error State - API Failure
export function ErrorState({
	onRetry,
	message,
}: {
	onRetry: () => void;
	message?: string;
}) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			className="flex flex-col items-center justify-center py-12 px-4 text-center"
		>
			<AlertTriangle className="w-16 h-16 text-red-500 mb-4" />
			<h3 className="text-lg font-semibold text-white mb-2">
				Unable to load prices
			</h3>
			<p className="text-sm text-[#94A3B8] mb-6">
				{message || "Please check your connection"}
			</p>
			<button
				onClick={onRetry}
				className="px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium flex items-center gap-2"
			>
				<RefreshCw className="w-4 h-4" />
				Retry
			</button>
		</motion.div>
	);
}

// No Selection State
export function NoSelectionState() {
	return (
		<motion.div
			initial={{ opacity: 0, scale: 0.95 }}
			animate={{ opacity: 1, scale: 1 }}
			className="flex flex-col items-center justify-center py-8 px-4 text-center"
		>
			<motion.div
				animate={{ y: [0, -10, 0] }}
				transition={{
					duration: 2,
					repeat: Number.POSITIVE_INFINITY,
					ease: "easeInOut",
				}}
				className="w-16 h-16 border-4 border-dashed border-[#475569] rounded-full mb-4"
			/>
			<p className="text-sm text-[#94A3B8]">Select a token to continue</p>
		</motion.div>
	);
}
