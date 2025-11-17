import { useQuery } from "@tanstack/react-query";
import { getSettings } from "../../services/apiSettings"; // ✅ or "../../services" if you have index.js

export function useSettings() {
  const {
    isLoading,
    error,
    data: settings,
  } = useQuery({
    queryKey: ["settings"], // ✅ fixed typo
    queryFn: getSettings,
  });

  return { isLoading, error, settings };
}
