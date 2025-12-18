import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const DoctorProfile = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000";

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/doctor/list`);
        if (!res.ok) throw new Error("Failed to fetch doctors");
        const data = await res.json();
        const selectedDoctor = data.find((d) => d.id === parseInt(id));
        if (!selectedDoctor) throw new Error("Doctor not found");
        setDoctor(selectedDoctor);
      } catch (err) {
        console.error(err);
        setDoctor(null);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!doctor) return <p>Doctor not found</p>;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4 bg-white rounded-xl shadow">
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={doctor.image_url || "/default-doctor.png"}
          alt={doctor.name}
          className="w-40 h-40 rounded-xl object-cover border-2 border-gray-200"
        />
        <div className="flex-1">
          <h2 className="text-2xl font-bold">{doctor.name}</h2>
          <p className="text-gray-600">{doctor.speciality}</p>
          <p><strong>Experience:</strong> {doctor.experience_years} years</p>
          <p><strong>Consultation Fee:</strong> ${doctor.consultation_fee}</p>
          <p className="mt-4">{doctor.about}</p>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
