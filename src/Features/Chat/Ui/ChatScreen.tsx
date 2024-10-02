import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  serverTimestamp,
  onSnapshot,
  getDoc,
  doc,
  orderBy,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../../Firebase/configs";
import { useParams } from "react-router-dom";

export default function ChatScreen() {
  const { patientId } = useParams();
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [chatId, setChatId] = useState(null);
  const [doctorData, setDoctorData] = useState(null);

  useEffect(() => {
    getDoctorData();
  }, [patientId]);

  useEffect(() => {
    const getChat = async () => {
      const chatQuery = query(
        collection(db, "chats"),
        where("patient_id", "==", patientId),
        where("doctor_id", "==", localStorage.getItem("id"))
      );
      const querySnapshot = await getDocs(chatQuery);

      if (querySnapshot.empty) {
        const chatRef = await addDoc(collection(db, "chats"), {
          patient_id: patientId,
          doctor_id: localStorage.getItem("id"),
        });
        setChatId(chatRef.id);
      } else {
        querySnapshot.forEach((doc) => {
          setChatId(doc.id);
        });
      }
    };

    getChat();
  }, [patientId]);

  useEffect(() => {
    if (chatId) {
      const messagesQuery = collection(db, "chats", chatId, "messages");
      const q = query(messagesQuery, orderBy("created_at", "desc"));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const messagesData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setMessages(messagesData);
      });
      return () => unsubscribe();
    }
  }, [chatId]);

  const sendMessage = async () => {
    setLoading(true);
    if (chatId && newMessage.trim()) {
      await addDoc(collection(db, "chats", chatId, "messages"), {
        sender_id: localStorage.getItem("id"),
        message: newMessage,
        created_at: serverTimestamp(),
      });
      await updateDoc(doc(db, "chats", chatId), {
        created_at: serverTimestamp(),
        last_message: newMessage,
      });
      setNewMessage("");
    }
    setLoading(false);
  };

  async function getDoctorData() {
    const doctorRef = doc(db, "users", patientId);
    const doctorSnapshot = await getDoc(doctorRef);
    if (doctorSnapshot) {
      setDoctorData(doctorSnapshot.data());
    } else {
      console.log("No such document!");
    }
  }

  return (
    <div className="w-[50%] mx-auto">
      <div className="flex items-center gap-2 bg-slate-200 p-4 rounded-t-[.5rem]">
        <img
          className="w-12 h-12 rounded-full object-cover"
          src={doctorData?.image}
          alt=" "
        />
        <h1 className="text-2xl font-bold mb-4"> {doctorData?.name}</h1>
      </div>
      <div className="justify-between bg-slate-100 rounded-b-[.5rem] flex flex-col w-full p-4 h-[75vh] scroll">
        <div className="flex flex-col-reverse  overflow-y-auto">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`w-fit p-2 rounded-lg mb-2 ${
                msg.sender_id === localStorage.getItem("id")
                  ? "bg-blue-500 text-white self-end"
                  : "bg-gray-300 text-black self-start"
              }`}
            >
              <div className="font-bold mb-1">{msg.message}</div>

              <div className="mt-2">
                {msg.created_at && (
                  <p
                    className={`${
                      msg.sender_id === localStorage.getItem("id")
                        ? "text-gray-200"
                        : "text-gray-600"
                    }  text-xs`}
                  >
                    {new Date(msg.created_at.toDate()).toLocaleString()}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="flex mt-4">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="border border-gray-300 p-2 w-full rounded-md"
            placeholder="Type a message..."
          />
          <button
            disabled={loading}
            onClick={sendMessage}
            className={`${
              loading ? "bg-blue-300" : "bg-blue-500"
            }  text-white p-2 ml-2 rounded-md`}
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}
