import { Card } from "flowbite-react";
import ReservationItem from "./ReservationItem";

function ReservationCard({ title }: { title: string }) {
  return (
    <Card className="h-[70vh] justify-start overflow-auto py-[1rem]">
      <h5 className="font-semibold text-[1.2rem]">{title}</h5>
      <ul className="h-[100%] divide-y divide-gray-200 dark:divide-gray-700">
        <ReservationItem />
        <ReservationItem />
        <ReservationItem />
        <ReservationItem />
        <ReservationItem />
        <ReservationItem />
        <ReservationItem />
        <ReservationItem />
      </ul>
    </Card>
  );
}

export default ReservationCard;
