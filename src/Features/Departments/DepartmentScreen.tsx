import { TextInput } from "flowbite-react";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import {
  emitAddDepartment,
  emitDeleteDepartment,
  emitUpdateDepartment,
} from "./Logic/DepartmentSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DepartmentList from "./components/DepartmentList";
import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../../Firebase/configs";

const schema = z.object({
  name: z.string().min(2, "name is required"),
});
type InputField = z.infer<typeof schema>;

function DepartmentScreen() {
  const dispatch = useDispatch();
  // const departmentsListRedux = useSelector((state) => state.department.list);
  const [departmentListState, setDepartmentListState] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<InputField>({
    resolver: zodResolver(schema),
  });

  // Fetch departments on component mount
  useEffect(() => {
    const departmentRef = collection(db, "departments");
    const q = query(
      departmentRef,
      where("center_id", "==", localStorage.getItem("id"))
    );
    onSnapshot(q, (querySnapshot) => {
      const departments = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      console.log(departments);
      setDepartmentListState([...departments]);
    });
  }, []);

  const onSubmit: SubmitHandler<InputField> = (values) => {
    if (selectedItem) {
      onUpdate({ values });
    } else {
      onCreate({ values });
    }
  };

  const onSelectedItem = (item) => {
    setValue("name", item.name);
    setSelectedItem(item);
  };

  const onCreate = async ({ values }) => {
    try {
      const response = await dispatch(emitAddDepartment(values));
      if (!response.error) {
        toast.success("Department added successfully");
        setValue("name", "");
        setSelectedItem(null);
      } else {
        toast.error("Failed to add department");
      }
    } catch (e) {
      setError("root", {
        message: `${e}`,
      });
    }
  };

  const onUpdate = async ({ values }) => {
    try {
      const response = await dispatch(
        emitUpdateDepartment({ ...selectedItem, name: values.name })
      );
      if (!response.error) {
        toast.success("Department updated successfully");
        setValue("name", "");
        setSelectedItem(null);
      } else {
        toast.error("Failed to update department");
      }
    } catch (error) {
      toast.error(error.message || "An error occurred");
    }
  };

  const onDelete = async (id) => {
    try {
      const response = await dispatch(emitDeleteDepartment(id));
      if (!response.error) {
        toast.success("Department removed successfully");
      } else {
        toast.error("Failed to remove department");
      }
    } catch (error) {
      toast.error(error.message || "An error occurred");
    }
  };

  return (
    <div>
      <div className="mx-auto w-[80vw]">
        <ToastContainer progressStyle={{ background: "blue" }} />
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextInput
            {...register("name")}
            type="text"
            placeholder="Department name ..."
            addon={
              <button className="font-semibold" type="submit">
                {isSubmitting ? "Loading ..." : selectedItem ? "Update" : "Add"}
              </button>
            }
            className="border-none outline-none"
          />
          {errors.name && (
            <h1 className="text-[1rem] text-red-700">
              {errors.name.message ?? ""}
            </h1>
          )}
          {errors.root && (
            <h1 className="text-[1rem] text-red-700">
              {errors.root.message ?? ""}
            </h1>
          )}
        </form>
        <DepartmentList
          departments={departmentListState}
          onDelete={onDelete}
          SelectedItem={selectedItem}
          onSelectedItem={onSelectedItem}
        />
      </div>
    </div>
  );
}

export default DepartmentScreen;
