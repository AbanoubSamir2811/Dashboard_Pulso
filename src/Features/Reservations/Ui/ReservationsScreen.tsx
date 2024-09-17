import { ToastContainer } from "react-toastify";
import AllReservationsList from "./Components/AllReservationsList";

export default function ReservationsScreen() {
  return (
    <div>
      <ToastContainer progressStyle={{ background: "blue" }} />
      <AllReservationsList />
    </div>
  );
}
