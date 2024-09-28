// import React, { useState } from 'react';
// import QRCode from 'react-qr-code';

// function QRCodeGenerator() {
//   const [text, setText] = useState('');

//   const handleTextChange = (event) => {
//     setText(event.target.value);
//   };

//   return (
//     <div className="container">
//       <input
//         type="text"
//         placeholder="Enter text or URL"
//         value={text}
//         onChange={handleTextChange}
//       />
//       <button onClick={() => {}}>Generate QR Code</button>
//       {text && <QRCode value={text} />}
//     </div>
//   );
// }

// export default QRCodeGenerator;


import React, { useEffect, useState } from 'react';
import { getUserData } from '../Auth/Logic/AuthService';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../../Firebase/configs';

const JitsiMeetComponent = () => {
  const [doctorData, setDoctorData] = useState('');
  useEffect(() => {
    let id = localStorage.getItem("id") ?? "";
    let docRef = doc(db, "users", id);
    onSnapshot(docRef, (doc) => {
      setDoctorData(doc.data());
    });
    const domain = "meet.jit.si";
    const options = {
      roomName: doctorData.name,  // استبدل هذا باسم الغرفة الخاصة بك
      width: "100%",
      height: "600px",
      parentNode: document.getElementById("jitsi-container"),
    //   jwt: '<jwt_token>',
    userInfo: {
        email: doctorData.email,
        displayName: doctorData.name
    }
    };

    const api = new window.JitsiMeetExternalAPI(domain, options);

    return () => {
      api.dispose();  // للتخلص من الجلسة عند إنهاء المكون
    };
  }, []);   

  return <div id="jitsi-container" style={{ height: '600px', width: '100%' }} />;
};

export default JitsiMeetComponent;
