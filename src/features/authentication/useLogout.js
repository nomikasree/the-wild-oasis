import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Logout as logoutApi } from "../../services/apiAuth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function useLogout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: logout, isLoading } = useMutation({
    mutationFn: logoutApi,

    onSuccess: () => {
      queryClient.clear(); // ✅ clears all cached data
      toast.success("Logged out successfully!");
      navigate("/login", { replace: true });
    },

    onError: (error) => {
      console.error("Logout failed:", error.message);
      toast.error("Error logging out");
    },
  });

  return { logout, isLoading };
}
