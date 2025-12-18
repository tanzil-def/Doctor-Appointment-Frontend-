import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext";
import { Calendar, Clock, User, Phone, Mail, FileText, Info, ChevronRight, CheckCircle } from "lucide-react";

const Appointment = () => {
  const { docId } = useParams();
  const navigate = useNavigate();
  const { backendUrl, token } = useContext(AppContext);

  const [loading, setLoading] = useState(true);
  const [doctor, setDoctor] = useState(null);

  const [dates, setDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [timeSlots, setTimeSlots] = useState([]);
  const [selectedTime, setSelectedTime] = useState(null);

  // Patient form
  const [patientName, setPatientName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("OTHER");
  const [note, setNote] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await axios.get(`${backendUrl}/api/doctor/list`);
        const found = res.data.find((d) => String(d.id) === String(docId));
        if (!found) {
          toast.error("Doctor not found");
          navigate("/doctors");
          return;
        }
        setDoctor(found);
        generateDates();
      } catch (err) {
        toast.error("Failed to load doctor");
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [docId]);

  const generateDates = () => {
    const temp = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      temp.push(d.toISOString().split("T")[0]);
    }
    setDates(temp);
  };

  const generateTimeSlots = () => {
    const slots = [];
    let hour = 10;
    let minute = 0;
    while (hour < 20 || (hour === 20 && minute <= 30)) {
      slots.push(`${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`);
      minute += 30;
      if (minute === 60) { minute = 0; hour++; }
    }
    setTimeSlots(slots);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setSelectedTime(null);
    generateTimeSlots();
  };

  const bookAppointment = async () => {
    if (!token) {
      toast.warn("Please login first");
      navigate("/login");
      return;
    }
    if (!selectedDate || !selectedTime) {
      toast.error("Please select date & time");
      return;
    }
    if (!patientName || !email) {
      toast.error("Please provide your name and email");
      return;
    }

    try {
      const res = await axios.post(
        `${backendUrl}/api/user/appointment`,
        { doctor_id: doctor.id, appointment_date: selectedDate, appointment_time: selectedTime },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const appointmentId = res.data.id;

      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("file_type", file.type.includes("image") ? "IMAGE" : "PDF");
        await axios.post(`${backendUrl}/api/user/appointments/${appointmentId}/documents`, formData, {
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
        });
      }

      toast.success("Appointment booked successfully!");
      navigate("/my-appointments");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Booking failed");
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 lg:py-16">
      
      {/* Header Section: Doctor Info Card */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row transition-all hover:shadow-2xl">
        <div className="md:w-1/3 bg-indigo-50 flex items-center justify-center p-6">
          <img
            src={doctor.image_url || "/default-doctor.png"}
            alt={doctor.name}
            className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-2xl shadow-lg border-4 border-white"
          />
        </div>
        <div className="md:w-2/3 p-8 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-widest mb-2">
            <CheckCircle size={16} /> Verified Specialist
          </div>
          <h2 className="text-4xl font-extrabold text-gray-800 mb-2">{doctor.name}</h2>
          <p className="text-lg text-gray-600 font-medium mb-4 flex items-center gap-2">
            <Info size={18} className="text-indigo-400" /> {doctor.speciality}
          </p>
          <div className="flex flex-wrap gap-4 mt-2">
            <span className="bg-green-50 text-green-700 px-4 py-2 rounded-full font-bold text-lg">
              Fee: ৳ {doctor.consultation_fee}
            </span>
            <span className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm flex items-center gap-2">
               Available 10:00 AM - 08:30 PM
            </span>
          </div>
        </div>
      </div>

      {/* Booking Process Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12">
        
        {/* Left Column: Date & Time Select */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-6">
              <Calendar className="text-indigo-600" /> 1. Select Date
            </h3>
            <div className="grid grid-cols-4 sm:grid-cols-7 lg:grid-cols-4 gap-3">
              {dates.map((d) => {
                const dateObj = new Date(d);
                return (
                  <button
                    key={d}
                    onClick={() => handleDateSelect(d)}
                    className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all ${
                      selectedDate === d 
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100 scale-105" 
                        : "border-gray-100 hover:border-indigo-200 bg-white text-gray-600"
                    }`}
                  >
                    <span className="text-[10px] uppercase font-bold opacity-70">
                      {dateObj.toLocaleDateString('en-US', { weekday: 'short' })}
                    </span>
                    <span className="text-lg font-extrabold">{dateObj.getDate()}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {selectedDate && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-6">
                <Clock className="text-indigo-600" /> 2. Available Time
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {timeSlots.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTime(t)}
                    className={`py-2 px-1 rounded-xl text-sm font-semibold border-2 transition-all ${
                      selectedTime === t 
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-md scale-105" 
                        : "border-gray-100 hover:border-indigo-100 bg-white text-gray-500 hover:bg-indigo-50"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Patient Details Form */}
        <div className="lg:col-span-7">
          <div className={`bg-white rounded-3xl p-8 border border-gray-100 shadow-xl transition-all duration-700 ${selectedTime ? "opacity-100 scale-100" : "opacity-30 pointer-events-none grayscale"}`}>
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-8">
              <User className="text-indigo-600" /> 3. Patient Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">Full Name</label>
                <div className="relative">
                   <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                   <input type="text" placeholder="e.g. Tanzil Ahmed" className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none" value={patientName} onChange={(e) => setPatientName(e.target.value)} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">Email Address</label>
                <div className="relative">
                   <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                   <input type="email" placeholder="example@mail.com" className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">Phone</label>
                <div className="relative">
                   <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                   <input type="text" placeholder="+880 1XXX-XXXXXX" className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">Gender</label>
                <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none appearance-none">
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase ml-1">Additional Note (Optional)</label>
              <textarea rows="3" placeholder="Describe your symptoms briefly..." className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none" value={note} onChange={(e) => setNote(e.target.value)} />
            </div>

            <div className="mt-5">
               <label className="flex items-center gap-2 p-4 bg-indigo-50 rounded-2xl border-2 border-dashed border-indigo-200 cursor-pointer hover:bg-indigo-100 transition-colors">
                  <FileText className="text-indigo-600" />
                  <span className="text-sm text-indigo-700 font-medium">{file ? file.name : "Attach Medical Reports (Image/PDF)"}</span>
                  <input type="file" hidden onChange={(e) => setFile(e.target.files[0])} />
               </label>
            </div>

            <button
              onClick={bookAppointment}
              className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-4 rounded-2xl shadow-lg shadow-indigo-100 flex items-center justify-center gap-2 group transition-all transform active:scale-95"
            >
              Confirm Appointment <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointment;