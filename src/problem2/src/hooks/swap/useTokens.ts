import { fetchTokenPrices } from "@/services/tokenService";
import { useQuery } from "@tanstack/react-query";

export function useTokens() {
	return useQuery({
		queryKey: ["tokens"],
		queryFn: fetchTokenPrices,
		staleTime: 60000, // Cache for 1 minute
		refetchInterval: 60000, // Refetch every minute
		retry: 3,
	});
}
