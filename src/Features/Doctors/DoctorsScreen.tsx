import { useState } from 'react';
import DoctorItem from './components/DoctorCard';
import doctor1 from '../../assets/doctor_1.png'
import { TextInput } from 'flowbite-react';
import AllDoctorsCard from './components/AllDoctorsCard';

function DoctorsScreen() {
    const[input, setInput]= useState('')
    function changeData(e) {
      setInput(e.target.value);
    }
    
    
    return (
      <div className="mx-auto w-[80vw]">
        <TextInput
        value={input}
        onChange={changeData}
        id="username3"
        type="text"
        addon={<div>Search</div>}
        className="border-none h-10 outline-none w-[80vw] m-2"
        placeholder='Search by Email'
      />
        <div className="grid grid-cols-2 gap-[2rem] md:grid-cols-2  mt-14">
        <AllDoctorsCard title='Our Doctors'/>
        <DoctorItem
          title="Mark goffman"
          subTitle="Cosmetic Dentistry"
          img={doctor1}
        />
        </div>
      </div>
    );
  
}

export default DoctorsScreen