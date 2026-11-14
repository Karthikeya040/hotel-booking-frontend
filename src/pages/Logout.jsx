
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("user");

    alert("You have logged out successfully!");

    navigate("/");
  }, [navigate]);

  return null;
}

export default Logout;
