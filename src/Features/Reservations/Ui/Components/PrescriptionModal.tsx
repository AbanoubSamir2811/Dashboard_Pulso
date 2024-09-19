import { Button, Label, Modal, Textarea, TextInput } from "flowbite-react";
import { useState } from "react";
import { addDoc, collection, getDocs } from "firebase/firestore";
import { db } from "../../../../Firebase/configs";
import { toast } from "react-toastify";
import { emitUpdateReservationStatue } from "../../Logic/ReservationsSlice";
import resrvationsStatus from "../../../../Core/Helpers/reservationsStatus";
import { useDispatch } from "react-redux";

export function PrescriptionModal({
  openModal,
  setOpenModal,
  selectedReservation,
}: {
  openModal: boolean;
  setOpenModal: any;
  selectedReservation: any;
}) {
  const dispatch = useDispatch();
  const [Loading, isLoading] = useState(false);
  const [diagnosis, setDiagnosis] = useState("");
  const [medicineName, setMedicineName] = useState("");
  const [medicineTime, setMedicineTime] = useState("");
  const [laboratoryName, setlaboratoryName] = useState("");
  const [rayName, setRayName] = useState("");
  const [medicines, setMedicines] = useState([]);
  const [laboratories, setLaboratories] = useState([]);
  const [rays, setRays] = useState([]);

  //! =================   Add ==========================

  const handleAddMedicine = () => {
    if (medicineName && medicineTime) {
      setMedicines((prevMedicines) => [
        ...prevMedicines,
        { name: medicineName, time: medicineTime },
      ]);
      setMedicineName("");
      setMedicineTime("");
    } else {
      toast.error("Please enter medicine name and time.");
    }
  };

  const handleAddLaboratory = () => {
    if (laboratoryName) {
      setLaboratories((prevAnalyses) => [
        ...prevAnalyses,
        { name: laboratoryName },
      ]);
      setlaboratoryName("");
    } else {
      toast.error("Please enter laboratory name.");
    }
  };

  const handleAddRay = () => {
    if (rayName) {
      setRays((prevRays) => [...prevRays, { name: rayName }]);
      setRayName("");
    } else {
      toast.error("Please enter ray name.");
    }
  };

  //! =================   Remove ==========================
  const handleRemoveMedicine = (index) => {
    setMedicines((prevMedicines) =>
      prevMedicines.filter((_, i) => i !== index)
    );
  };

  const handleRemoveLaboratory = (index) => {
    setLaboratories((prevAnalyses) =>
      prevAnalyses.filter((_, i) => i !== index)
    );
  };

  const handleRemoveRay = (index) => {
    setRays((prevRays) => prevRays.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    isLoading(true);
    if (!diagnosis) {
      toast.error("Please enter diagnosis.");
      isLoading(false);
      return;
    }
    const prescriptionData = {
      reservation_id: selectedReservation.id,
      // center_id: selectedReservation.center_id,
      doctor_id: selectedReservation.doctor_id,
      patient_id: selectedReservation.patient_id,
      description: diagnosis,
      laboratories: laboratories,
      medicines: medicines,
      rays: rays,
      created_at: new Date(Date.now()),
    };

    try {
      console.log(prescriptionData);
      //! add prescription

      const prescriptionsCollection = collection(db, "prescriptions");
      await addDoc(prescriptionsCollection, prescriptionData);
      //! update reservation status
      const newData = {
        id: selectedReservation?.id,
        status: resrvationsStatus.finished,
      };
      dispatch(emitUpdateReservationStatue({ values: newData }));
      //!
      toast.success("Prescription added successfully.");
      setOpenModal(false);
      await getDocs(prescriptionsCollection);
      resetData();
      isLoading(false);
    } catch (error) {
      console.log(error);
      toast.error("Failed to add prescription.");
      isLoading(false);
    }
  };

  function resetData() {
    setDiagnosis("");
    setMedicines([]);
    setLaboratories([]);
    setRays([]);
  }

  const user = selectedReservation.user ?? {};

  return (
    <>
      <Modal
        show={openModal}
        size="md"
        popup
        onClose={() => setOpenModal(false)}
      >
        <Modal.Header />
        <Modal.Body className="w-[100%]">
          <div className="space-y-6 flex flex-col">
            <h3 className="text-center font-bold text-xl text-gray-900 dark:text-white">
              Prescription
            </h3>

            <div className="flex gap-4 justify-start">
              <h1 className="font-bold text-[1rem]"> Patient : </h1>
              <h1> {user.email} </h1> {/* Replace with actual patient data */}
            </div>

            {/* diagnosis */}
            <div>
              <div className="mb-2 block">
                <Label value="Diagnosis" />
              </div>
              <Textarea
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                placeholder=""
                required
              />
            </div>
            {/* medicines */}

            <div className="mt-4">
              <h4 className="font-bold text-base">Medicines</h4>
              <div className="flex gap-2">
                <TextInput
                  type="text"
                  placeholder="Medicine Name"
                  value={medicineName}
                  onChange={(e) => setMedicineName(e.target.value)}
                />
                <TextInput
                  type="text"
                  placeholder="Time"
                  value={medicineTime}
                  onChange={(e) => setMedicineTime(e.target.value)}
                />
                <Button onClick={handleAddMedicine}>Add</Button>
              </div>
              <ul className="w-full mt-[1rem]">
                {medicines.map((medicine, index) => (
                  <li
                    className=" flex items-center gap-2 w-ful justify-between px-4 py-2 border rounded-[.5rem] border-blue-400 "
                    key={index}
                  >
                    <div>
                      {medicine.name} - {medicine.time}
                    </div>
                    <button
                      className="text-red-500 hover:text-red-600 text-[1.1rem] font-bold"
                      onClick={() => handleRemoveMedicine(index)}
                    >
                      X
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            {/* laboratory */}

            <div className="mt-4">
              <h4 className="font-bold text-base">Laboratory</h4>
              <div className="flex gap-2">
                <TextInput
                  className="w-full"
                  type="text"
                  placeholder="laboratory Name"
                  value={laboratoryName}
                  onChange={(e) => setlaboratoryName(e.target.value)}
                />
                <Button onClick={handleAddLaboratory}>Add</Button>
              </div>
              <ul className="w-full mt-[1rem]">
                {laboratories.map((analysis, index) => (
                  <li
                    className=" flex items-center gap-2 w-ful justify-between px-4 py-2 border rounded-[.5rem] border-blue-400 "
                    key={index}
                  >
                    {analysis.name}
                    <button
                      className="text-red-500 hover:text-red-600 text-[1.1rem] font-bold"
                      onClick={() => handleRemoveLaboratory(index)}
                    >
                      X
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <h4 className="font-bold text-base">Rays</h4>
              <div className="flex gap-2">
                <TextInput
                  className="w-full"
                  type="text"
                  placeholder="Ray Name"
                  value={rayName}
                  onChange={(e) => setRayName(e.target.value)}
                />
                <Button onClick={handleAddRay}>Add</Button>
              </div>
              <ul className="w-full mt-[1rem]">
                {rays.map((ray, index) => (
                  <li
                    className=" flex items-center gap-2 w-ful justify-between px-4 py-2 border rounded-[.5rem] border-blue-400 "
                    key={index}
                  >
                    {ray.name}
                    <button
                      className="text-red-500 hover:text-red-600 text-[1.1rem] font-bold"
                      onClick={() => handleRemoveRay(index)}
                    >
                      X
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-center w-full">
              <Button
                disabled={Loading}
                className="w-full"
                onClick={handleSubmit}
              >
                {Loading ? "Loading" : "Submit"}
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}
