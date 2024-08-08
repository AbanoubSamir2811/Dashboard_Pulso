import { Card, Progress } from "flowbite-react";

function ResverationProgress() {
  return (
    <Card className="w-[100%]">
      <div className="flex flex-col gap-2">
        <div className="text-base font-medium">Sergury</div>
        <Progress progress={45} color="dark" />
        <div className="text-base font-medium text-blue-700">
          Maternity ward
        </div>
        <Progress progress={45} color="blue" />
        <div className="text-base font-medium text-red-700">Pediaatrix</div>
        <Progress progress={70} color="red" />
        <div className="text-base font-medium text-green-700">Green</div>
        <Progress progress={30} color="green" />
        <div className="text-base font-medium text-yellow-700">Yellow</div>
        <Progress progress={20} color="yellow" />
        <div className="text-base font-medium text-indigo-700">Indigo</div>
        <Progress progress={80} color="indigo" />
        <div className="text-base font-medium text-purple-700">Purple</div>
        <Progress progress={100} color="purple" />
      </div>
    </Card>
  );
}

export default ResverationProgress;
