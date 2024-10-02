import { Card } from "flowbite-react";
import ReservationItem from "./ReservationItem";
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
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PrescriptionModal } from "./PrescriptionModal";
import helpersFunctions from "../../../../Core/Helpers/helpers_functions";
import { useNavigate, useNavigation } from "react-router-dom";

function ReservationListItems({
  title,
  status,
}: {
  title: string;
  status?: string;
}) {
  const [Loading, isLoading] = useState(false);
  const dispatch = useDispatch();
  const [openModal, setOpenModal] = useState(false);
  const [openPrescriptionModal, setOpenPrescriptionModal] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState({});
  const [reservations, setReservations] = useState([]);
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

  }, []);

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

  const navigate = useNavigate();
  function onClickstart(reservation) {
    setSelectedReservation(reservation);
    navigate("/qrcode");
  }
  const reservationList = reservations.map((reservation) => {
    return (
      <ReservationItem
        onClickstart={() => onClickstart(reservation)}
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
        isFirst={reservations.indexOf(reservation) === 0}
      />
    );
  });

  return (
    <>
      <div
        className="bg-white border border-gray-100 rounded-[.4rem] shadow-md px-[1rem] 
       w-full h-[85vh] flex-col justify-start  overflow-auto py-[1rem]
        hover:shadow-2xl shadow-gray-300  hover:scale-104 duration-300 
       "
      >
        <div className="flex justify-between">
          <h5 className="font-semibold text-[1.2rem]">{title}</h5>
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

export default ReservationListItems;
