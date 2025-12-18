import { useContext } from "react";
import { AdminContext } from "../../context/AdminContext";

const DoctorCard = ({ doctor }) => {
  const { backendUrl } = useContext(AdminContext);

  // Encode URL to handle spaces / special chars
  const imageSrc = doctor.image_url
    ? `${backendUrl}${encodeURI(doctor.image_url)}`
    : "/default-doctor.png"; // served from public folder

  return (
    <div className="border p-4 rounded w-60 flex flex-col items-center gap-2 bg-white">
      <img
        src={imageSrc}
        alt={doctor.name}
        className="w-20 h-20 rounded-full object-cover"
        onError={(e) => { e.target.src = "/default-doctor.png"; }} // fallback
      />
      <p className="font-medium">{doctor.name}</p>
      <p className="text-sm text-gray-500">{doctor.speciality}</p>
      <p className="text-sm text-gray-400">
        {doctor.is_available ? "Available" : "Unavailable"}
      </p>
    </div>
  );
};

export default DoctorCard;
