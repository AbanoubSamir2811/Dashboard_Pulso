import { ToastContainer } from "react-toastify";
import resrvationsStatus from "../../../Core/Helpers/reservationsStatus";
import ReservationListItems from "./Components/ReservationListItems";
import { PrescriptionModal } from "./Components/PrescriptionModal";

export default function ReservationsScreen() {
  return (
    <div>
      <ToastContainer progressStyle={{ background: "blue" }} />
      <div className="flex gap-2 w-full">
        <ReservationListItems title="Pendding" />
        <ReservationListItems
          status={resrvationsStatus.finished}
          title="Finished"
        />
      </div>
    </div>
  );
}
