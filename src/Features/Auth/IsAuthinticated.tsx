import { useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import AuthHelper from "./Logic/AuthHelper";
// checking if user authnticated
export default function IsAuthinticated() {
  const navigate = useNavigate();
  useEffect(() => {
    const id = localStorage.getItem("id");
    AuthHelper.getCurrentAuth().then((user)=>{
      localStorage.setItem("role", user.role)
    });
    if (!id) {
      navigate("/register");
    }
  }, [navigate]);
  return <Outlet />;
}
