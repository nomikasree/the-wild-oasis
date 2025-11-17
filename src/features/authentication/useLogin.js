// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { Login } from "../../services/apiAuth";
// import { useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";

// export function useLogin() {
//   const queryClient = useQueryClient();
//   const navigate = useNavigate();

//   const { mutate: login, isLoading } = useMutation({
//     mutationFn: ({ email, password }) => Login({ email, password }),

//     onSuccess: (user) => {
//       // Manually settign data into react query cache
//       queryClient.setQueryData(["user"], user);
//       navigate("/dashboard");
//     },

//     onError: (error) => {
//       console.log("Login failed:", error.message);
//       toast.error("Incorrect Credentials");
//     },
//   });

//   return { login, isLoading };
// }

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Login } from "../../services/apiAuth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: login, isPending: isLoading } = useMutation({
    mutationFn: ({ email, password }) => Login({ email, password }),

    onSuccess: (data) => {
      // ✅ Extract user from Supabase response
      const user = data?.user;
      if (!user) {
        toast.error("No user returned from server.");
        return;
      }

      // ✅ Cache user data
      queryClient.setQueryData(["user"], user);

      toast.success("Login successful!");
      navigate("/dashboard", { replace: true });
    },

    onError: (error) => {
      console.error("❌ Login failed:", error.message);
      toast.error("Invalid email or password");
    },
  });

  return { login, isLoading };
}
