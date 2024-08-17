import { useLocation, useParams } from "react-router-dom";
import DoctorDetals from "./Components/doctorsDetails/DoctorDetals";
import Experince from "./Components/expirince/Experince";
import ShortBiografy from "./Components/shortBiografy/ShortBiografy";
import WorhShifts from "./Components/workingShifts/WorhShifts";

function DoctorProfile() {
  const params = useParams();
  const location = useLocation();
  return (
    <>
      {/* <h1>{params.id}</h1>
      <h1>{location.state.id}</h1> */}
      <DoctorDetals />
      <ShortBiografy />
      <Experince />
      <WorhShifts />
    </>
  );
}

export default DoctorProfile;
