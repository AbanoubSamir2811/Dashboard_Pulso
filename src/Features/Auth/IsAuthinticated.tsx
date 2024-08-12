import { useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
// checking if user authnticated
export default function IsAuthinticated() {
  const navigate = useNavigate();
  useEffect(() => {
    const id = localStorage.getItem("id");
    if (!id) {
      navigate("/register");
    }
  }, [navigate]);
  return <Outlet />;
}
