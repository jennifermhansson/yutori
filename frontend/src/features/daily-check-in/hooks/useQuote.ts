import { useQuery } from "@tanstack/react-query";
import { getQuote } from "../../../api/quoteOfTheDay";

export function useQuote() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["quote"],
    queryFn: () => getQuote(),
    staleTime: Infinity,
  });

  return {
    quote: (data && data.length > 0) ? data[0] : null,
    isLoading,
    error,
  };
}