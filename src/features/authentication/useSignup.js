import { useMutation } from "@tanstack/react-query";
import { signup as signupAPi } from "../../services/apiAuth";
import toast from "react-hot-toast";

export function useSignup() {
  const { mutate: signup, isLoading } = useMutation({
    mutationFn: signupAPi,
    onSuccess: (user) => {
      console.log(user);
      toast.success(
        "Account Successfully Created. Please verify the new account from the user's email address "
      );
    },
  });
  return { signup, isLoading };
}
