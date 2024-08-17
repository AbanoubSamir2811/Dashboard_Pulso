import { Card } from "flowbite-react";
import DoctorItem from "./DoctorItem";

function AllDoctorsCard({ title }: { title: string }) {
  return (
    <Card className="justify-start overflow-auto py-[1rem]  rounded-[2rem] w-[100%] h-[90vh] shadow-lg">
      <h5 className="font-semibold text-[1.2rem]">{title}</h5>
      <ul className="h-[100%] divide-y divide-gray-200 dark:divide-gray-700">
        <DoctorItem />
        <DoctorItem />
        <DoctorItem />
        <DoctorItem />
        <DoctorItem />
        <DoctorItem />
        <DoctorItem />
      </ul>
    </Card>
  );
}

export default AllDoctorsCard;
