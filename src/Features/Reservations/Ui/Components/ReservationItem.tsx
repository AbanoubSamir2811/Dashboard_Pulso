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
        <div className="flex gap-4">
          <div
            onClick={onClickFinished}
            className={`
              cursor-pointer
                bg-green-600
               w-fit h-fit  rounded-[.4rem] text-center p-2 font-semibold text-[1.5rem]`}
          >
            <p className="truncate text-sm font-medium text-white">Finished</p>
          </div>

          <div
            onClick={onClickCanceled}
            className={`
              cursor-pointer
                bg-red-700
               w-fit h-fit  rounded-[.4rem] text-center p-2 font-semibold text-[1.5rem]`}
          >
            <p className="truncate text-sm font-medium text-white">Canceled</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReservationItem;
