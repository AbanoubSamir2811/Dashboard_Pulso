// import { doc, setDoc, collection, getDoc, query, where, getDocs, deleteDoc } from "firebase/firestore";
// import { db } from "../../../Firebase/configs";
// import { useDispatch, useSelector } from "react-redux";
// import { useEffect, useState } from "react";
// import { emitGetBlogs } from "../departmentsSlice";
// import { emitGetSelectedDepartments } from "../getSelectedDepartmentsSlice";

// function Departiments() {
//   const dispatch = useDispatch();
//   const departments = useSelector((state) => state.AllDepartment.departmentsList);
//   const selectedDepartments = useSelector((state) => state.selectedDepartment.selectedDepartmentsList);
//   const [getDepartments, setGetDepartments] = useState([]);
//   useEffect(()=>{
//     dispatch(emitGetSelectedDepartments());
//     dispatch(emitGetBlogs());

//   },[]);

// async function handleChange(event) {
//   const isChecked = event.target.checked;
//   const name = event.target.name; // Get the name attribute of the checkbox
//   const id = event.target.id; // Get the name attribute of the checkbox
//   const docRef = doc(db, 'users', localStorage.getItem("id"));
//   const subCollectionRef = collection(docRef, "departments");

//   // Add a document to the subcollection

//   // await setDoc(doc(subCollectionRef, id), {
//   //   isChecked: isChecked,
//   //   name: name,
//   //   departmentId: id,
//   // })
//   //   .then(() => {
//   //     console.log('Data sent to Firebase successfully!');
//   //   })
//   //   .catch((error) => {
//   //     console.error('Error sending data to Firebase:', error);
//   //   });

//   if (isChecked){
//     await setDoc(doc(subCollectionRef, id), {
//       isChecked: true,
//       department: name,
//       id : id
//     })
//       .then(() => {
//         console.log('Data sent to Firebase successfully!');
//       })
//       .catch((error) => {
//         console.error('Error sending data to Firebase:', error);
//       });
//     }else{
//       deleteDoc(doc(subCollectionRef, id))
//         .then(() => {
//           console.log("Document deleted successfully!");
//       })
//         .catch((error) => {
//           console.error("Error deleting document:", error);
//       });
//     }
// }
//   return (
//     <div>
//       {departments.map((department)=> (
//         <div>
//           <input type="checkbox" id={department?.id} name={department?.department} checked={department.isChecked} onChange={handleChange} />
//           <label htmlFor={department?.id} >{department?.department}</label>
//         </div>)

//       )}
//     </div>
//   )
// }

// export default Departiments

import {
  doc,
  setDoc,
  collection,
  getDoc,
  query,
  where,
  getDocs,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../../../Firebase/configs";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { emitGetBlogs } from "../departmentsSlice";
import { emitGetSelectedDepartments } from "../getSelectedDepartmentsSlice";
import { Checkbox, Label, Radio } from "flowbite-react";

function Departments() {
  const dispatch = useDispatch();
  const [refresh, setRefrsh] = useState(false);
  const departments = useSelector(
    (state) => state.AllDepartment.departmentsList
  );
  const selectedDepartments = useSelector(
    (state) => state.selectedDepartment.selectedDepartmentsList
  );
  const [getDepartments, setGetDepartments] = useState([]);

  useEffect(() => {
    dispatch(emitGetSelectedDepartments());
    dispatch(emitGetBlogs());
  }, [refresh]);

  async function handleChange(event) {
    setRefrsh(!refresh);

    const isChecked = event.target.checked;
    const name = event.target.name; // Get the name attribute of the checkbox
    const id = event.target.id; // Get the name attribute of the checkbox

    const docRef = doc(db, "users", localStorage.getItem("id"));
    const subCollectionRef = collection(docRef, "departments");

    // Find the corresponding department in `selectedDepartments` based on `id`
    const foundDepartment = selectedDepartments.find((dept) => dept.id === id);
    const departmentData = foundDepartment
      ? { ...foundDepartment, isChecked }
      : { id, name, isChecked };

    // Update the document in the subcollection
    await setDoc(doc(subCollectionRef, id), departmentData)
      .then(() => {
        console.log("Data sent to Firebase successfully!");
      })
      .catch((error) => {
        console.error("Error sending data to Firebase:", error);
      });
  }

  return (
    <div>
      <h1 className="font-bold text-[1.5rem] mb-[1rem]">
        Control your Departments
      </h1>
      {departments.map((department) => (
        <div key={department.id} className="flex items-center space-x-2 ">
          {" "}
          {/* Add a key for better performance */}
          <Checkbox
            id={department.id}
            name={department.department}
            checked={
              // Check for `isChecked` in both `selectedDepartments` and `department`
              selectedDepartments.some((dept) => dept.id === department.id)
                ? selectedDepartments.find((dept) => dept.id === department.id)
                    .isChecked
                : department.isChecked || false // Default to false if not found in `selectedDepartments`
            }
            onChange={handleChange}
          />
          <Label htmlFor={department.id}>{department.department}</Label>
        </div>
      ))}
    </div>
  );
}

export default Departments;

// import { doc, setDoc, collection, getDoc, query, where, getDocs } from "firebase/firestore";
// import { db } from "../../../Firebase/configs";
// import { useDispatch, useSelector } from "react-redux";
// import { useEffect, useState } from "react";
// import { emitGetBlogs } from "../departmentsSlice";
// import { emitGetSelectedDepartments } from "../getSelectedDepartmentsSlice";

// function Departments() {
//   const dispatch = useDispatch();
//   const departments = useSelector((state) => state.AllDepartment.departmentsList);
//   const selectedDepartments = useSelector((state) => state.selectedDepartment.selectedDepartmentsList);
//   const [allDepartmentsMap, setAllDepartmentsMap] = useState(new Map());

//   useEffect(() => {
//     dispatch(emitGetSelectedDepartments());
//     dispatch(emitGetBlogs()); // Assuming emitGetBlogs is related to departments

//     // Combine departments and selectedDepartments into a single map
//     const combinedMap = new Map();
//     departments.forEach((department) => {
//       combinedMap.set(department.id, { ...department, isSelected: false });
//     });
//     selectedDepartments.forEach((selectedDepartment) => {
//       combinedMap.set(selectedDepartment.id, { ...selectedDepartment, isSelected: true });
//     });
//     setAllDepartmentsMap(combinedMap);
//   }, [dispatch, departments, selectedDepartments]);

//   async function handleChange(event) {
//     const isChecked = event.target.checked;
//     const id = event.target.id; // Get the id attribute of the checkbox
//     const name = event.target.name;
//     // Update the corresponding department in the map
//     const updatedDepartment = { ...allDepartmentsMap.get(id), isSelected: selectedDepartments[event.target.index].isChecked };
//     setAllDepartmentsMap(new Map(allDepartmentsMap.entries()));
//     allDepartmentsMap.set(id, updatedDepartment);

//     // Update Firebase subcollection (optional)
//     if (isChecked) {
//       const docRef = doc(db, "users", localStorage.getItem("id"));
//       const subCollectionRef = collection(docRef, "departments");
//       await setDoc(doc(subCollectionRef, id), {
//         isChecked: true,
//         departmentId: id,
//         name:name
//       })
//         .then(() => {
//           console.log("Data sent to Firebase successfully!");
//         })
//         .catch((error) => {
//           console.error("Error sending data to Firebase:", error);
//         });
//     }else{
//       const docRef = doc(db, "users", localStorage.getItem("id"));
//       const subCollectionRef = collection(docRef, "departments");
//       await setDoc(doc(subCollectionRef, id), {
//         isChecked: false,
//         departmentId: id,
//         name:name
//       })
//         .then(() => {
//           console.log("Data sent to Firebase successfully!");
//         })
//         .catch((error) => {
//           console.error("Error sending data to Firebase:", error);
//         });
//     }
//   }

//   return (
//     <div>
//       {Array.from(allDepartmentsMap.values()).map((department, index) => (
//         <div key={department.id}>
//           <input
//             type="checkbox"
//             id={department.id}
//             name={department.name} // Assuming department.department exists
//             checked={department.isSelected}
//             index={index}
//             onChange={handleChange}
//           />
//           <label htmlFor={department.id}>{department.isSelected ? department.name : department.department}</label>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Departments;
