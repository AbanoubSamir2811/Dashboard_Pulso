import cover from "../../../assets/doctor_1.png";
function ReservationItem() {
  return (
    <div>
      <li className="py-3 sm:py-4">
        <div className="flex items-center space-x-4">
          <div className="shrink-0">
            <img
              alt="Neil image"
              height="32"
              src={cover}
              width="32"
              className="rounded-full"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
              Neil Sims
            </p>
            <p className="truncate text-sm text-gray-500 dark:text-gray-400">
              email@windster.com
            </p>
          </div>
        </div>
      </li>
    </div>
  );
}

export default ReservationItem;
