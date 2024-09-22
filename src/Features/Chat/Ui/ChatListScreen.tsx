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
      where("doctor_id", "==", localStorage.getItem("id"))
    );
    const querySnapshot = await getDocs(chatQuery);
    const fetchedChats = [];

    for (const chatDoc of querySnapshot.docs) {
      const chatData = { id: chatDoc.id, ...chatDoc.data() };
      const messagesRef = collection(db, "chats", chatDoc.id, "messages");
      const lastMessageQuery = query(
        messagesRef,
        orderBy("created_at", "desc"),
        limit(1)
      );
      const lastMessageSnapshot = await getDocs(lastMessageQuery);
      if (!lastMessageSnapshot.empty) {
        const lastMessage = lastMessageSnapshot.docs[0].data();
        chatData.lastMessage = lastMessage;
        if (chatData.patient_id) {
          const patientRef = doc(db, "users", chatData.patient_id);
          const patientSnapshot = await getDoc(patientRef);
          if (patientSnapshot.exists()) {
            chatData.patient = patientSnapshot.data();
          } else {
            console.log("Doctor not found for ID:", chatData.patient_id);
          }
        } else {
          console.log("Doctor ID is missing for chat:", chatData.id);
        }

        fetchedChats.push(chatData);
      }
    }

    setChats(fetchedChats);
    setLoading(false);
  };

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
                Last message: {chat.lastMessage?.message}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
