import { createContext, useState } from "react";
import axios from "axios";

export const AdminContext = createContext();

export const AdminContextProvider = ({ children }) => {
  const [aToken, setAToken] = useState(localStorage.getItem("aToken") || "");
  const [dashData, setDashData] = useState(null);
  const [doctors, setDoctors] = useState([]); // added

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const adminLogin = (token) => {
    localStorage.setItem("aToken", token);
    setAToken(token);
  };

  const adminLogout = () => {
    localStorage.removeItem("aToken");
    setAToken("");
    setDashData(null);
    setDoctors([]);
  };

  const getAllDoctors = async () => {
    if (!aToken) return;
    try {
      const { data } = await axios.get(`${backendUrl}/api/doctor/list`, {
        headers: { Authorization: `Bearer ${aToken}` },
      });
      setDoctors(data); // save doctors
    } catch (error) {
      console.error("Get all doctors error:", error);
    }
  };

  return (
    <AdminContext.Provider
      value={{
        aToken,
        adminLogin,
        adminLogout,
        backendUrl,
        dashData,
        getAllDoctors,
        doctors,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};
