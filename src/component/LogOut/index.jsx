import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookies";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    Cookies.removeItem("jwtToken");
    navigate("/login");
  }, [navigate]);

  return null; 
};

export default Logout;