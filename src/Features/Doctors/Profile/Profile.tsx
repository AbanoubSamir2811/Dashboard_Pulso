import DoctorsArtichle from "./Components/doctorsArtichle/DoctorsArtichle"
import DoctorDetals from "./Components/doctorsDetails/DoctorDetals"
import Experince from "./Components/expirince/Experince"
import ShortBiografy from "./Components/shortBiografy/ShortBiografy"
import WorhShifts from "./Components/workingShifts/WorhShifts"


function Profile() {
  return (
    <>
      <DoctorDetals/>
      <ShortBiografy/>
      <Experince/>
      <WorhShifts/>
      <DoctorsArtichle/>
    </>
  )
}

export default Profile