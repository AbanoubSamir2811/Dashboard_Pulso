import { useEffect, useState } from "react";
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { db } from "../../../../Firebase/configs";
import resrvationsStatus from "../../../../Core/Helpers/reservationsStatus";
import { AppAlertModal } from "../../../../core/globelComponents/AppAlertModal";
import { useDispatch } from "react-redux";
import { emitUpdateReservationStatue } from "../../Logic/ReservationsSlice";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PrescriptionModal } from "./PrescriptionModal";
import AllReservationsItem from "./AllReservationsItem";
import helpersFunctions from "../../../../Core/Helpers/helpers_functions";
import { Button } from "flowbite-react";

function AllReservationsList({}: {}) {
  const [Loading, isLoading] = useState(false);
  const dispatch = useDispatch();
  const [openModal, setOpenModal] = useState(false);
  const [openPrescriptionModal, setOpenPrescriptionModal] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState({});
  const [reservations, setReservations] = useState([]);
  const [status, setStatus] = useState(null);
  useEffect(() => {
    const fetchReservationsWithUser = async () => {
      const usersRef = collection(db, "users");
      const reservationRef = collection(db, "reservations");
      let authId = localStorage.getItem("id");

      let q = query(
        reservationRef,
        where(
          localStorage.getItem("role") == "center" ? "center_id" : "doctor_id",
          "==",
          authId
        ),
        orderBy("reservationDateTime", "asc")
      );
      if (status) {
        q = query(q, where("status", "==", status));
      }
      onSnapshot(q, async (querySnapshot) => {
        const data = await Promise.all(
          querySnapshot.docs.map(async (reservationDoc) => {
            const { patient_id, ...rest } = reservationDoc.data();
            const docRef = doc(usersRef, patient_id);
            const docSnap = await getDoc(docRef);
            const userData = docSnap.exists() ? docSnap.data() : null;
            return {
              id: reservationDoc.id,
              user: userData,
              patient_id: patient_id,
              ...rest,
            };
          })
        );
        setReservations(data);
      });
    };

    fetchReservationsWithUser();
    console.log(reservations)

  }, [status]);

  function cancelReservation() {
    try {
      const newData = {
        id: selectedReservation?.id,
        status: resrvationsStatus.canceled,
      };
      const response = dispatch(
        emitUpdateReservationStatue({ values: newData })
      );
      if (response.error) {
        toast.error(response.error);
      } else {
        toast.success("Reservation canceled successfully");
      }
      isLoading(false);
    } catch (e) {
      isLoading(false);
      toast.error(e.message ?? "Something went wrong");
    }
    setOpenModal(false);
  }

  const reservationList = reservations.map((reservation, index) => {
    return (
      <AllReservationsItem
        isFirst={index === 0}
        onClickCanceled={() => {
          setSelectedReservation(reservation);
          setOpenModal(true);
        }}
        onClickFinished={() => {
          console.log(reservation.patient_id);
          setSelectedReservation(reservation);
          setOpenPrescriptionModal(true);
        }}
        key={reservation.id}
        reservation={reservation}
      />
    );
  });

  return (
    <>
      <div className="flex justify-between mx-[1rem] mb-[1rem]">
        <h1 className="text-[1.5rem] font-semibold">Filter</h1>
        <div className="flex gap-2">
          <Button onClick={() => setStatus(null)} gradientMonochrome="purple">
            All
          </Button>
          <Button
            onClick={() => setStatus(resrvationsStatus.finished)}
            gradientMonochrome="success"
          >
            Finished
          </Button>
          <Button
            onClick={() => setStatus(resrvationsStatus.pending)}
            gradientMonochrome="lime"
          >
            Pending
          </Button>
          <Button
            onClick={() => setStatus(resrvationsStatus.canceled)}
            gradientMonochrome="failure"
          >
            Canceled
          </Button>
        </div>
      </div>
      <div
        className="bg-white border border-gray-100 rounded-[.4rem] shadow-md px-[1rem] 
       w-full h-[85vh] flex-col justify-start  overflow-auto py-[1rem]
        hover:shadow-2xl shadow-gray-300  hover:scale-104 duration-300 
       "
      >
        <div className="flex justify-between">
          <h5 className="font-semibold text-[1.2rem]">All Reservations</h5>
          <div className="text-white bg-slate-700 px-[1rem] rounded-[.4rem] p-2 font-semibold text-[1.5rem]">
            {reservationList.length}
          </div>
        </div>
        <ul className="h-[100%] divide-y divide-gray-200 dark:divide-gray-700">
          {reservationList}
        </ul>
      </div>
      <AppAlertModal
        openModal={openModal}
        setOpenModal={setOpenModal} // Ensure this is passed properly
        onClickOk={cancelReservation} // Your function to handle the "Yes, I'm sure" button
        isLoading={Loading}
        message="Are you sure you want to cancel this reservation?"
      />
      <PrescriptionModal
        openModal={openPrescriptionModal}
        setOpenModal={setOpenPrescriptionModal}
        selectedReservation={selectedReservation}
      />
      {/*  */}
    </>
  );
}

export default AllReservationsList;
