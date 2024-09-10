import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast, ToastContainer } from "react-toastify";
import { useDispatch } from "react-redux";
import {
  emitAddWorkingHours,
  emitDeleteWorkingHours,
  emitUpdateWorkingHours,
} from "../../Logic/WorkingHoursSlice";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../../../../Firebase/configs";
import dayjs from "dayjs";
import "dayjs/locale/en-gb"; // Optional for locale settings

// Update schema to accept time string with AM/PM format
const schema = z.object({
  time: z.string().min(1, "Time is required"),
});

type InputField = z.infer<typeof schema>;

export default function BasicTimePicker({ selectedDay }) {
  const dispatch = useDispatch();
  const [selectedTime, setSelectedTime] = useState(null);
  const [workingHoursList, setWorkingHoursList] = useState([]);

  const {
    handleSubmit,
    control,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<InputField>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    setSelectedTime(null);
    const doctorId = localStorage.getItem("id");
    if (!doctorId || !selectedDay?.id) return;
    const workingHoursRef = collection(db, "workingHours");
    const q = query(
      workingHoursRef,
      where("doctor_id", "==", doctorId),
      where("day_id", "==", selectedDay.id)
    );
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const theList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setWorkingHoursList([...theList]);
    });
    return () => unsubscribe();
  }, [selectedDay?.id]);

  const onSubmit: SubmitHandler<InputField> = async (data) => {
    const { time } = data; // Extract time directly from data
    const newData = {
      day_id: selectedDay?.id,
      time: time, // Time is already in "hh:mm A" format
    };
    if (selectedTime) {
      await onUpdate(newData);
    } else {
      await onCreate(newData);
    }
  };

  const onCreate = async (values) => {
    try {
      const response = dispatch(emitAddWorkingHours(values));
      if (!response.error) {
        toast.success("Time added successfully");
        setValue("time", "");
        setSelectedTime(null);
      } else {
        toast.error("Failed to add time");
      }
    } catch (e) {
      setError("root", {
        message: `${e}`,
      });
    }
  };

  const onUpdate = async (values) => {
    try {
      const response = await dispatch(
        emitUpdateWorkingHours({ ...selectedTime, time: values.time })
      );
      if (!response.error) {
        toast.success("Time updated successfully");
        setValue("time", "");
        setSelectedTime(null);
      } else {
        toast.error("Failed to update time");
      }
    } catch (error) {
      toast.error(error.message || "An error occurred");
    }
  };

  const onDelete = async (id) => {
    try {
      const response = dispatch(emitDeleteWorkingHours(id));
      if (!response.error) {
        toast.success("Time removed successfully");
      } else {
        toast.error("Failed to remove time");
      }
    } catch (error) {
      toast.error(error.message || "An error occurred");
    }
  };

  var workingHours = workingHoursList.map((e) => {
    return (
      <div
        onClick={() => setSelectedTime(e)}
        className={`${
          e.id === selectedTime?.id ? "bg-gray-300" : "bg-[#0047AB]"
        }  my-2 flex gap-4 p-1  w-fit text-white rounded-[.5rem] justify-center items-center`}
      >
        <h1>{e.time}</h1>
        <button
          className="bg-red-600 rounded-[.5rem] p-1"
          onClick={() => onDelete(e.id)}
        >
          Delete
        </button>
      </div>
    );
  });
  return (
    <div className="mx-[5rem] mt-[2rem] justify-center items-center">
      <ToastContainer progressStyle={{ background: "blue" }} />

      <form
        className="flex flex-col justify-start items-center"
        onSubmit={handleSubmit(onSubmit)}
      >
        {selectedTime && (
          <span className="text-[1rem] font-bold mb-2">
            {selectedTime.time}
          </span>
        )}
        <div>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Controller
              name="time"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <TimePicker
                  label="Select Time"
                  name="q"
                  value={field.value ? dayjs(field.value) : null}
                  onChange={(newValue) => {
                    if (newValue && newValue.isValid()) {
                      const formattedTime = newValue.format("hh:mm A"); // Format time as "hh:mm A" for AM/PM
                      field.onChange(formattedTime); // Set formatted time in form state
                    } else {
                      field.onChange(""); // Handle null case
                    }
                  }}
                  renderInput={(params) => <input {...params} />}
                />
              )}
            />
          </LocalizationProvider>
          <button
            className="bg-[#0047AB] text-white rounded-[.5rem] p-1 mx-2"
            type="submit"
            disabled={isSubmitting}
          >
            {selectedTime ? "Update Time" : "Add Time"}
          </button>
        </div>
        {errors.time && (
          <span className="text-red-500 mt-1">{errors.time.message}</span>
        )}
      </form>
      <div className="flex flex-col justify-center  items-center mt-[2rem]">
        {workingHours}
      </div>
    </div>
  );
}
