import { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  getDocs,
  orderBy,
  limit,
  getDoc,
  doc,
} from "firebase/firestore";
import { db } from "../../../Firebase/configs";
import { useNavigate } from "react-router-dom";

export default function ChatListScreen() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [chats, setChats] = useState([]);

  useEffect(() => {
    fetchChats();
  }, []);

  const fetchChats = async () => {
    setLoading(true);
    const chatQuery = query(
      collection(db, "chats"),
      where("doctor_id", "==", localStorage.getItem("id")),
      orderBy("created_at", "desc")
    );
    const querySnapshot = await getDocs(chatQuery);
    await Promise.all(
      querySnapshot.docs.map(async (doc) => {
        var patientId = doc.data().patient_id;
        var patientData = await getPatientData(patientId);
        const chatData = {
          id: doc.id,
          ...doc.data(),
          patient: { ...patientData },
        };
        return chatData;
      })
    )
      .then((chatList) => {
        setChats(chatList);
        console.log(chatList.length);
        setLoading(false);
      })
      .catch((e) => {
        console.error(e);
        setChats([]);
        setLoading(false);
      });
  };
  async function getPatientData(patientId) {
    const patientRef = doc(db, "users", patientId);
    const patientSnapshot = await getDoc(patientRef);
    return patientSnapshot.data();
  }

  return (
    <div className="mx-auto w-[50%] h-[75vh]">
      <h2 className="text-lg font-semibold mb-4">Chats</h2>

      {loading ? (
        <div className="text-center justify-center text-lg font-semibold mb-4">
          Loading...
        </div>
      ) : (
        <ul className="space-y-2">
          {chats.map((chat) => (
            <li
              key={chat.id}
              className="cursor-pointer p-2 border rounded-md bg-gray-100 hover:bg-gray-200"
              onClick={() => {
                navigate(`/chat/${chat?.patient?.id}`);
              }}
            >
              <div className="flex items-center gap-2">
                <img
                  className="w-10 h-10 rounded-full object-cover"
                  src={chat?.patient?.image}
                  alt=" "
                />
                <h1 className="text-[1rem] font-bold">{chat?.patient?.name}</h1>
              </div>
              <p className="text-sm text-gray-600">
                Last message: {chat.last_message ?? ""}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
