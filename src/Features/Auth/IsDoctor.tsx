import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

function IsDoctor() {
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("role") != "doctor") {
      navigate("/");
    }
  }, [navigate]);
  return <Outlet />;
}

export default IsDoctor;
