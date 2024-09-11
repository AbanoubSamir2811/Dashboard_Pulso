import ReservationListItems from "../../Reservations/Ui/Components/ReservationListItems";

function Reservations() {
  return (
    <div className="grid grid-cols-2 gap-5">
      <ReservationListItems title={"Pendding Examination"} />
      <ReservationListItems title={"Finished Examination"} />
    </div>
  );
}

export default Reservations;
