import ReservationCard from "./ReservationCard";

function Reservations() {
  return (
    <div className="grid grid-cols-2 gap-5">
      <ReservationCard title={"Pendding Examination"} />
      <ReservationCard title={"Finished Examination"} />
    </div>
  );
}

export default Reservations;
