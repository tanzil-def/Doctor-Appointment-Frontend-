// src/App.jsx
import { Route, Routes, Navigate } from "react-router-dom";
import { useContext } from "react";
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Login from "./pages/Login";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile"; // User Profile
import DoctorProfile from "./pages/DoctorProfile"; // Doctor Profile
import Appointments from "./pages/Appointments";
import Appointment from "./pages/Appointment";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { ToastContainer } from "react-toastify";
import NotFound from "./pages/NotFound";
import { AppContext } from "./context/AppContext";

const App = () => {
  const { user, token, loading } = useContext(AppContext);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="mx-4 sm:mx-[10%]">
      <ToastContainer />
      <Navbar />
      <ScrollToTop />

      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Doctors */}
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctors/:specialty" element={<Doctors />} />
        <Route path="/doctor/:id" element={<DoctorProfile />} />

        {/* Auth */}
        <Route path="/login" element={token ? <Navigate to="/profile" replace /> : <Login />} />

        {/* Info */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* User Profile */}
        <Route
          path="/profile"
          element={token && user ? <Profile /> : <Navigate to="/login" replace />}
        />

        {/* Appointments */}
        <Route
          path="/my-appointments"
          element={token ? <Appointments /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/appointment/:docId"
          element={token ? <Appointment /> : <Navigate to="/login" replace />}
        />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
