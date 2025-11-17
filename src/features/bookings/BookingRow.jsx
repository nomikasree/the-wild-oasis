import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import {
  HiPencil,
  HiTrash,
  HiEye,
  HiArrowDownOnSquare,
  HiArrowUpOnSquare,
} from "react-icons/hi2";

import Tag from "../../ui/Tag";
import Table from "../../ui/Table";
import { formatCurrency, formatDistanceFromNow } from "../../utils/helpers";
import { format, isToday } from "date-fns";
import Menus from "../../ui/Menus";
import { useCheckout } from "../check-in-out/useCheckout";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import { useDeleteBooking } from "./useDeleteBooking";
import { deleteBooking } from "../../services/apiBookings";

// Cabin name styling
const Cabin = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
`;

// Guest info (stacked name + email)
const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    color: var(--color-grey-500);
    font-size: 1.2rem;
  }
`;

// Price
const Amount = styled.div`
  font-family: "Sono";
  font-weight: 500;
`;

function BookingRow({ booking }) {
  const {
    id: bookingId,
    created_at,
    startDate,
    endDate,
    numNights,
    numGuests,
    totalPrice,
    status,
    guests,
    cabins,
  } = booking;

  // Safe access
  const guestName = guests?.fullName || "Unknown Guest";
  const email = guests?.email || "No Email";
  const cabinName = cabins?.name || "No Cabin";

  const navigate = useNavigate();
  const { checkout, isCheckingOut } = useCheckout();
  const { isDeleting, deleteSingleBooking } = useDeleteBooking();

  // Tag color mapping
  const statusToTagName = {
    unconfirmed: "blue",
    "checked-in": "green",
    "checked-out": "silver",
  };

  // Handlers for menu actions
  function handleSeeDetails() {
    navigate(`/bookings/${bookingId}`);
  }
  function handleCheckIn() {
    navigate(`/checkin/${bookingId}`);
  }

  // function handleEdit() {
  //   navigate(`/bookings/edit/${bookingId}`);
  // }

  function handleDelete() {
    // This would trigger your delete logic (could show confirmation modal)
    console.log("Delete booking:", bookingId);
  }

  return (
    <Table.Row role="row">
      <Cabin>{cabinName}</Cabin>

      <Stacked>
        <span>{guestName}</span>
        <span>{email}</span>
      </Stacked>

      <Stacked>
        <span>
          {isToday(new Date(startDate))
            ? "Today"
            : formatDistanceFromNow(startDate)}{" "}
          &rarr; {numNights} night stay
        </span>
        <span>
          {format(new Date(startDate), "MMM dd yyyy")} &mdash;{" "}
          {format(new Date(endDate), "MMM dd yyyy")}
        </span>
      </Stacked>

      <Tag type={statusToTagName[status] || "grey"}>
        {status?.replace("-", " ") || "Unknown"}
      </Tag>

      <Amount>{formatCurrency(totalPrice)}</Amount>

      {/* ✅ Proper Menus structure */}
      <Modal>
        <Menus.Menu>
          {/* Three-dot toggle button */}
          <Menus.Toggle id={bookingId} />

          {/* Menu items (visible when toggle is clicked) */}
          <Menus.List id={bookingId}>
            <Menus.Button icon={<HiEye />} onClick={handleSeeDetails}>
              See details
            </Menus.Button>
            {status === "unconfirmed" && (
              <Menus.Button
                icon={<HiArrowDownOnSquare />}
                onClick={handleCheckIn}
              >
                Check In
              </Menus.Button>
            )}

            {status === "checked-in" && (
              <Menus.Button
                icon={<HiArrowUpOnSquare />}
                onClick={() => checkout(bookingId)}
                disabled={isCheckingOut}
              >
                Check Out
              </Menus.Button>
            )}

            {/* <Menus.Button icon={<HiPencil />} onClick={handleEdit}>
            Edit
          </Menus.Button> */}

            <Modal.Open opens="delete">
              <Menus.Button icon={<HiTrash />} onClick={handleDelete}>
                Delete Bookings
              </Menus.Button>
            </Modal.Open>
          </Menus.List>
        </Menus.Menu>
        <Modal.Window name="delete">
          <ConfirmDelete
            resourceName="booking"
            onConfirm={() => deleteSingleBooking(bookingId)}
          />
        </Modal.Window>
      </Modal>
    </Table.Row>
  );
}

export default BookingRow;
