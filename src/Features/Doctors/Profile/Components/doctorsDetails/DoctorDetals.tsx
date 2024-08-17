import doctor3 from "../../../../../assets/doctor_1.png";

function DoctorDetals() {
  return (
    <div className="container-full mx-auto md:px-4 my-4 buttons">
      <div className="mx-9">
        <a
          href="#"
          className="flex flex-col items-center  border border-gray-200 rounded-lg shadow md:flex-row pe-0  bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700 mx-2"
        >
          <div className="flex flex-col w-full justify-between p-4 leading-normal max-w-3/4 px-4 mx-2	">
            <h5 className="py-3 px-4 mx-2">ORTHODONTIC SOLUTIONS</h5>
            <h1 className="py-3 px-4 mx-2 mb-2 lg:text-5xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
              John Pierson, RDH
            </h1>
            <p className="py-3 px-4 mx-2 mb-3 font-normal text-gray-700 dark:text-gray-400">
              Phone: +(012) 8743-954
            </p>
            <hr />
            <p className=" py-3 px-4 mx-2 mb-3 font-normal text-gray-700 dark:text-gray-400">
              Office: +(012) 3456-789
            </p>
            <hr />
            <p className="py-3 px-4 mx-2 mb-3 font-normal text-gray-700 dark:text-gray-400">
              Email: example@ex.com
            </p>
            <hr />
            <div className="text-3xl py-3 px-4 mx-2 w-44 flex justify-around">
              <i className="fab fa-facebook"></i>
              <i className="fab fa-twitter"></i>
              <i className="fab fa-pinterest"></i>
            </div>
          </div>
          <div className="h-full w-full">
            <img
              className="object-cover w-full mx-0  h-auto max-w-1/4  rounded-lg img"
              src={doctor3}
              alt=" "
            />
          </div>
        </a>
      </div>
    </div>
  );
}

export default DoctorDetals;
