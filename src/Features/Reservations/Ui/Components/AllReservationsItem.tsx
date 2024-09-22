import resrvationsStatus from "../../../../Core/Helpers/reservationsStatus";
import helpersFunctions from "../../../../Core/Helpers/helpers_functions";
function AllReservationsItem({
  reservation,
  onClickFinished,
  onClickCanceled,
  isFirst,
}: {
  onClickFinished: VoidFunction;
  onClickCanceled: VoidFunction;
  reservation: any;
  isFirst: boolean;
}) {
  const user = reservation.user;
  return (
    <div className="py-4">
      <li className="py-3 sm:py-4 flex justify-between">
        <div>
          <div className="flex items-center space-x-4">
            <div className="shrink-0">
              {user.image && (
                <img
                  alt=""
                  src={user.image}
                  className="rounded-full h-[3rem] w-[3rem]  object-cover"
                />
              )}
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
        </div>
        <div className="flex gap-4 items-center">
          <h1 className="truncate text-sm font-medium text-gray-900 dark:text-white">
            {helpersFunctions.getFormattedDate(reservation.reservationDateTime)}
          </h1>
          <div
            className={`${
              (helpersFunctions.isDateExpired(reservation.reservationDate) &&
                reservation.status === resrvationsStatus.pending) ||
              reservation.status === resrvationsStatus.canceled
                ? "bg-red-500"
                : reservation.status === resrvationsStatus.pending
                ? "bg-yellow-500"
                : "bg-green-500"
            } w-fit rounded-[.4rem] text-center p-2 font-semibold text-[1.5rem]`}
          >
            <p className="truncate text-sm font-medium text-white">
              {helpersFunctions.isDateExpired(reservation.reservationDate) &&
              reservation.status === resrvationsStatus.pending
                ? "expired"
                : reservation.status}
            </p>
          </div>
        </div>
      </li>

      {localStorage.getItem("role") == "doctor" &&
        isFirst &&
        reservation.status === resrvationsStatus.pending && (
          <div className="flex gap-4">
            {reservation.reservationDate.toString() ==
              helpersFunctions.getCurrentDate().toString() && (
              <div
                onClick={onClickFinished}
                className={`
              cursor-pointer
                bg-green-600
               w-fit h-fit  rounded-[.4rem] text-center p-2 font-semibold text-[1.5rem]`}
              >
                <p className="truncate text-sm font-medium text-white">
                  Finished
                </p>
              </div>
            )}
            <div
              onClick={onClickCanceled}
              className={`
              cursor-pointer
                bg-red-700
               w-fit h-fit  rounded-[.4rem] text-center p-2 font-semibold text-[1.5rem]`}
            >
              <p className="truncate text-sm font-medium text-white">
                Canceled
              </p>
            </div>
          </div>
        )}
    </div>
  );
}

export default AllReservationsItem;
