import { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [experience, setExperience] = useState("");
  const [fees, setFees] = useState("");
  const [speciality, setSpeciality] = useState("");
  const [degree, setDegree] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [about, setAbout] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");

  const { backendUrl, aToken } = useContext(AdminContext);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("dob", dob || null);
      formData.append("gender", gender || null);
      formData.append("speciality", speciality);
      formData.append("experience_years", experience ? Number(experience) : null);
      formData.append("about", about || null);
      formData.append("consultation_fee", Number(fees));
      formData.append("degree", degree || null);
      formData.append("address", JSON.stringify({ line1: address1, line2: address2 }));
      if (docImg) formData.append("image", docImg);

      const { data } = await axios.post(
        `${backendUrl}/api/admin/doctors`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${aToken}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("Doctor added successfully!");

      // Reset form
      setDocImg(null);
      setName("");
      setEmail("");
      setPassword("");
      setExperience("");
      setFees("");
      setSpeciality("");
      setDegree("");
      setAddress1("");
      setAddress2("");
      setAbout("");
      setDob("");
      setGender("");
    } catch (err) {
      if (err.response?.data?.detail?.includes("Email already exists")) {
        toast.error(`A doctor with this email: "${email}" already exists!`);
      } else {
        toast.error(
          err.response?.data?.detail || "Something went wrong, please try again."
        );
      }
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="m-5 w-full">
      <p className="mb-3 text-lg font-medium">Add Doctor</p>
      <div className="bg-white px-8 py-8 border rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll">
        {/* Doctor Image Upload */}
        <div className="flex items-center gap-4 mb-8 text-gray-500">
          <label htmlFor="doc-img">
            <img
              className="w-16 h-16 bg-gray-100 rounded-full cursor-pointer"
              src={docImg ? URL.createObjectURL(docImg) : "http://localhost:5173/default-doctor.png"}
              alt="Doctor"
            />
          </label>
          <input
            onChange={(e) => setDocImg(e.target.files[0])}
            type="file"
            id="doc-img"
            hidden
          />
          <p>Upload Doctor picture</p>
        </div>

        {/* Form Fields */}
        <div className="flex flex-col lg:flex-row items-start gap-10 text-gray-600">
          <div className="w-full lg:flex-1 flex flex-col gap-4">
            <div className="flex-1 flex flex-col gap-1">
              <p>Doctor name</p>
              <input
                className="border rounded px-3 py-2 border-gray-300"
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="Name"
                required
                autoComplete="name"
              />
            </div>
            <div className="flex-1 flex flex-col gap-1">
              <p>Doctor email</p>
              <input
                className="border rounded px-3 py-2 border-gray-300"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="Email"
                required
                autoComplete="username"
              />
            </div>
            <div className="flex-1 flex flex-col gap-1">
              <p>Doctor password</p>
              <input
                className="border rounded px-3 py-2 border-gray-300"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Password"
                required
                autoComplete="current-password"
              />
            </div>
            <div className="flex-1 flex flex-col gap-1">
              <p>Experience</p>
              <select
                className="border rounded px-3 py-2 border-gray-300"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
              >
                <option value="">Select years</option>
                {[...Array(20)].map((_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1} year{i + 1 > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1 flex flex-col gap-1">
              <p>Doctor Fee</p>
              <input
                className="border rounded px-3 py-2 border-gray-300"
                value={fees}
                onChange={(e) => setFees(e.target.value)}
                type="number"
                placeholder="Fee"
                required
              />
            </div>
            <div className="flex-1 flex flex-col gap-1">
              <p>Date of Birth</p>
              <input
                className="border rounded px-3 py-2 border-gray-300"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                type="date"
              />
            </div>
            <div className="flex-1 flex flex-col gap-1">
              <p>Gender</p>
              <select
                className="border rounded px-3 py-2 border-gray-300"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="">Select gender</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="w-full lg:flex-1 flex flex-col gap-4">
            <div className="flex-1 flex flex-col gap-1">
              <p>Speciality</p>
              <input
                className="border rounded px-3 py-2 border-gray-300"
                value={speciality}
                onChange={(e) => setSpeciality(e.target.value)}
                type="text"
                placeholder="Speciality"
                required
              />
            </div>
            <div className="flex-1 flex flex-col gap-1">
              <p>Education</p>
              <input
                className="border rounded px-3 py-2 border-gray-300"
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                type="text"
                placeholder="Education"
              />
            </div>
            <div className="flex-1 flex flex-col gap-1">
              <p>Address</p>
              <input
                className="border rounded px-3 py-2 border-gray-300"
                value={address1}
                onChange={(e) => setAddress1(e.target.value)}
                type="text"
                placeholder="Address line 1"
              />
              <input
                className="border rounded px-3 py-2 border-gray-300"
                value={address2}
                onChange={(e) => setAddress2(e.target.value)}
                type="text"
                placeholder="Address line 2"
              />
            </div>
          </div>
        </div>

        <div>
          <p className="mt-4 mb-2 text-gray-600">About doctor</p>
          <textarea
            className="w-full border rounded px-4 pt-2 border-gray-300"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            placeholder="Write about doctor"
            rows={5}
          />
        </div>

        <button
          type="submit"
          className="bg-primary text-white px-10 py-3 mt-4 rounded-full"
        >
          Add doctor
        </button>
      </div>
    </form>
  );
};

export default AddDoctor;
