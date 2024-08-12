
function WorhShifts() {
  return (
    <div className="container-full mx-auto md:px-5 my-4 w-[80vw]  h-auto buttons">
        <h1 className="py-3 px-4 mx-2 mb-2 text-4xl font-bold tracking-tight text-gray-900 dark:text-white">Working Shifts</h1>
        <div className="grid md:grid-cols-3 lg:grid-cols-3 sm:grid-cols-1 lg:gap-4 md:gap-2 justify-items-stretch w-full md:md:md:h-40">
            <button type="button" className="animate-pulse py-2.5 px-5 me-2 mb-2 w-auto h-28 text-lg font-medium text-gray-900 focus:outline-none rounded-lg border border-gray-200 hover:text-blue-700 focus:z-10 focus:ring-4 dark:focus:ring-gray-700 bg-gray-300 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white">Monday</button>
            <button type="button" className="animate-pulse py-2.5 px-5 me-2 mb-2 w-auto h-28 text-lg font-medium text-gray-900 focus:outline-none rounded-lg border border-gray-200 hover:text-blue-700 focus:z-10 focus:ring-4 dark:focus:ring-gray-700 bg-gray-300 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white">Tuesday</button>
            <button type="button" className="animate-pulse py-2.5 px-5 me-2 mb-2 w-auto h-28 text-lg font-medium text-gray-900 focus:outline-none rounded-lg border border-gray-200 hover:text-blue-700 focus:z-10 focus:ring-4 dark:focus:ring-gray-700 bg-gray-300 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white">Wednesday</button>
        </div>
        <div className="grid md:grid-cols-3 lg:grid-cols-3 sm:grid-cols-1 sm:mt-60 sm:mb-60 lg:my-1 md:my-1 gap-4 gap-y-3 justify-items-stretch w-full md:md:h-40">
            <button type="button" className="animate-pulse py-2.5 px-5 me-2 mb-2 w-auto h-28 text-lg font-medium text-gray-900 focus:outline-none rounded-lg border border-gray-200 hover:text-blue-700 focus:z-10 focus:ring-4 dark:focus:ring-gray-700 bg-gray-300 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white">Thursday</button>
            <button type="button" className="animate-pulse py-2.5 px-5 me-2 mb-2 w-auto h-28 text-lg font-medium text-gray-900 focus:outline-none rounded-lg border border-gray-200 hover:text-blue-700 focus:z-10 focus:ring-4 dark:focus:ring-gray-700 bg-gray-300 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white">Friday</button>
            <button type="button" className="animate-pulse py-2.5 px-5 me-2 mb-2 w-auto h-28 text-lg font-medium text-gray-900 focus:outline-none rounded-lg border border-gray-200 hover:text-blue-700 focus:z-10 focus:ring-4 dark:focus:ring-gray-700 bg-gray-300 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white">Saturday</button>
        </div>
    </div>
  )
}

export default WorhShifts