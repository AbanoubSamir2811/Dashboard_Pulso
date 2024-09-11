import { Button } from "flowbite-react";
import cover from "../../../../assets/doctor_1.png";
import resrvationsStatus from "../../../../Core/Helpers/reservationsStatus";
function ReservationItem({
  reservation,
  onClickFinished,
  onClickCanceled,
}: {
  onClickFinished: VoidFunction;
  onClickCanceled: VoidFunction;
  reservation: any;
}) {
  const user = reservation.user;
  return (
    <div className="py-4">
      <li className="py-3 sm:py-4">
        <div className="flex items-center space-x-4">
          <div className="shrink-0">
            <img
              alt=""
              height="32"
              src={cover}
              width="32"
              className="rounded-full"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
              {user.name}
            </p>
            <p className="truncate text-sm text-gray-500 dark:text-gray-400">
              {user.email}
            </p>
          </div>
        </div>
      </li>

      {reservation.status === resrvationsStatus.pending && (
        <div className="flex justify-between">
          <Button onClick={onClickFinished} color="success" pill>
            Finished
          </Button>
          <Button onClick={onClickCanceled} color="failure" pill>
            Canceled
          </Button>
        </div>
      )}
    </div>
  );
}

export default ReservationItem;
