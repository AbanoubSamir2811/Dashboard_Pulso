import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { emitGetDays, emitGetWorkingHours } from "../Logic/WorkingHoursSlice";
import BasicTimePicker from "./Components/AddWorkingHoursField";

export default function WorkingHoursScreen() {
  const dispatch = useDispatch();
  const daysListRedux = useSelector((state) => state.workingHours.days);
  const [daysListState, setDaysListState] = useState([]);
  const [selectedDay, setSelectedDay] = useState({});

  useEffect(() => {
    function getData() {
      dispatch(emitGetDays());
    }
    getData();
    setDaysListState(daysListRedux);
    onSelectedDay(daysListRedux[0]);
  }, []);

  //!
  function onSelectedDay(day) {
    setSelectedDay(day);
  }

  var theList = daysListState.map((day) => {
    return (
      <div
        onClick={() => {
          onSelectedDay(day);
        }}
        key={day?.id}
        className={`${
          day?.id === selectedDay?.id ? "bg-gray-300" : "bg-[#0047AB]"
        } cursor-pointer  p-[1rem] rounded-[.5rem] text-white font-semibold  duration-300 ease-in-out`}
      >
        <h1> {day?.name}</h1>
      </div>
    );
  });

  ///!
  return (
    <div>
      <div className="flex justify-between mx-[5rem]">{theList}</div>
      <BasicTimePicker selectedDay={selectedDay} />
    </div>
  );
}
