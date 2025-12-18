import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const AppContext = createContext();
const backendUrl = import.meta.env.VITE_BACKEND_URL;

const AppContextProvider = ({ children }) => {
  // ---------- Auth states ----------
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [role, setRole] = useState(localStorage.getItem("role") || "");
  const [user, setUser] = useState(null);

  // ---------- Loading / Error ----------
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ---------- Doctors ----------
  const [doctors, setDoctors] = useState([]);

  // ---------- LOGIN ----------
  const login = async (accessToken, userRole) => {
    localStorage.setItem("token", accessToken);
    localStorage.setItem("role", userRole);
    setToken(accessToken);
    setRole(userRole);
    await fetchUserProfile(accessToken);
    await getDoctorsData(accessToken);
  };

  // ---------- LOGOUT ----------
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setToken("");
    setRole("");
    setUser(null);
    setDoctors([]);
  };

  // ---------- FETCH USER PROFILE ----------
  const fetchUserProfile = async (accessToken) => {
    if (!accessToken) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/profile`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setUser(data);
    } catch (err) {
      console.error("Profile fetch failed", err);
      setUser(null);
      setError("Failed to load profile. Please login again.");
      logout(); // force logout on 401
    } finally {
      setLoading(false);
    }
  };

  // ---------- FETCH DOCTORS ----------
  const getDoctorsData = async (accessToken = token) => {
    if (!accessToken) return;
    try {
      const { data } = await axios.get(`${backendUrl}/api/doctor/list`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setDoctors(data);
    } catch (err) {
      console.error("Failed to fetch doctors", err);
      setDoctors([]);
    }
  };

  // ---------- EFFECTS ----------
  // Fetch user + doctors on initial load
  useEffect(() => {
    if (token) {
      fetchUserProfile(token);
      getDoctorsData();
    } else {
      setLoading(false);
    }
  }, [token]);

  return (
    <AppContext.Provider
      value={{
        backendUrl,
        token,
        role,
        user,
        setUser,
        login,
        logout,
        fetchUserProfile,
        doctors,
        getDoctorsData,
        loading,
        error,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
