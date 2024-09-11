import { ToastContainer } from "react-toastify";
import ReservationListItems from "../../Reservations/Ui/Components/ReservationListItems";
import resrvationsStatus from "../../../Core/Helpers/reservationsStatus";

function Reservations() {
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

export default Reservations;
