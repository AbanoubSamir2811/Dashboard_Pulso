import Reservations from "./Components/Reservation";

export default function DashboardScreen() {
  return (
    <div className="flex flex-col gap-[2rem]">
      <p className="text-[2rem] font-bold">Dashboard</p>
      <Reservations />
      {/* <ResverationProgress /> */}
    </div>
  );
}
