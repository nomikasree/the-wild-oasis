// ✅ useBooking.js
import { useQuery } from "@tanstack/react-query";
import { getBooking } from "../../services/apiBookings";
import { useParams } from "react-router-dom";

export function useBooking() {
  const { bookingId } = useParams();

  // ✅ Pass queryFn as a function, not as a direct call
  const {
    isLoading,
    data: booking,
    error,
  } = useQuery({
    queryKey: ["bookings", bookingId], // include bookingId for uniqueness
    queryFn: () => getBooking(bookingId), // ✅ FIXED
    retry: false,
  });

  return { isLoading, booking, error };
}
