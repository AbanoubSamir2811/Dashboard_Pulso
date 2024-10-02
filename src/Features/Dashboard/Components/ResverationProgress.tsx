import { Card, Progress } from "flowbite-react";

function ResverationProgress({reservations}) {
  return (
    <Card className="w-[100%]">
      <div className="flex flex-col gap-2">
        <div className="text-base font-medium">Sergury</div>
        <Progress progress={45} color="dark" />
        <div className="text-base font-medium text-blue-700">
          Maternity ward
        </div>
        <Progress progress={45} color="blue" />
        <div className="text-base font-medium text-red-700">Pediatrics Department</div>
        <Progress progress={70} color="red" />
        <div className="text-base font-medium text-green-700">Emergency Department</div>
        <Progress progress={30} color="green" />
        <div className="text-base font-medium text-yellow-700">Intensive Care Unit (ICU)</div>
        <Progress progress={20} color="yellow" />
        <div className="text-base font-medium text-indigo-700">Operating Room</div>
        <Progress progress={80} color="indigo" />
        <div className="text-base font-medium text-purple-700">Laboratory</div>
        <Progress progress={100} color="purple" />
        <div className="text-base font-medium text-cyan-700">Cardiology Department</div>
        <Progress progress={45} color="cyan" />
        <div className="text-base font-medium text-gray-700">Neurology Department</div>
        <Progress progress={60} color="gray" />
        <div className="text-base font-medium text-lime-700">Orthopedics Department</div>
        <Progress progress={70} color="lime" />
        <div className="text-base font-medium text-pink-700">Outpatient Department</div>
        <Progress progress={30} color="pink" />
        <div className="text-base font-medium text-teal-700">Oncology Department</div>
        <Progress progress={10} color="teal" />
      </div>
    </Card>
  );
}

export default ResverationProgress;
