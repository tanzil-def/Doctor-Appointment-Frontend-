import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { Camera, Mail, Phone, Calendar, User as UserIcon, LogOut, Edit3, Save, X } from "lucide-react";

const Profile = () => {
  const { user, setUser, backendUrl, token, fetchUserProfile, logout, loading } = useContext(AppContext);
  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(null);

  if (!user) return <Navigate to="/" />; // Redirect if no user
  if (loading) return (
    <div className="flex justify-center items-center h-96">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>
  );

  const updateProfile = async () => {
    try {
      const formData = new FormData();
      formData.append("name", user.name || "");
      formData.append("phone", user.phone || "");
      formData.append("dob", user.dob || "");
      formData.append("gender", user.gender || "");
      if (image) formData.append("image", image);

      await axios.patch(`${backendUrl}/api/user/profile`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success("Profile updated successfully!");
      setIsEdit(false);
      setImage(null);
      fetchUserProfile(token);
    } catch (err) {
      toast.error("Failed to update profile");
    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 p-4 md:p-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Side */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-indigo-600 h-24 w-full"></div>
            <div className="px-6 pb-8 flex flex-col items-center">
              <div className="relative -mt-12">
                <label className="relative block group cursor-pointer">
                  <img
                    src={
                      image
                        ? URL.createObjectURL(image)
                        : user?.image_url
                        ? `${backendUrl}${user.image_url}`
                        : "/avatar.png"
                    }
                    alt="profile"
                    className="w-32 h-32 rounded-3xl object-cover border-4 border-white shadow-lg transition-transform group-hover:scale-105"
                  />
                  {isEdit && (
                    <div className="absolute inset-0 bg-black/40 rounded-3xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="text-white" size={24} />
                      <input type="file" hidden onChange={(e) => setImage(e.target.files[0])} />
                    </div>
                  )}
                </label>
              </div>

              <div className="text-center mt-4">
                <h2 className="text-2xl font-bold text-gray-800">{user?.name}</h2>
                <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm font-semibold mt-1">
                  Patient ID: #00{user?.id || '24'}
                </span>
              </div>

              <div className="w-full mt-8 space-y-4">
                <div className="flex items-center gap-3 text-gray-600 p-3 bg-gray-50 rounded-xl">
                  <Mail size={18} className="text-indigo-500" />
                  <span className="text-sm truncate">{user?.email}</span>
                </div>
                <button
                  onClick={logout}
                  className="w-full flex items-center justify-center gap-2 border-2 border-red-50 text-red-500 py-3 rounded-2xl hover:bg-red-50 transition-colors font-semibold"
                >
                  <LogOut size={18} /> Logout
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Details */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-10">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-800">Medical Record Info</h3>
                <p className="text-gray-500 text-sm">Update your personal data to help doctors provide better care.</p>
              </div>
              {!isEdit ? (
                <button onClick={() => setIsEdit(true)} className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
                  <Edit3 size={18} /> Edit
                </button>
              ) : (
                <div className="flex gap-2">
                  <button onClick={() => setIsEdit(false)} className="flex items-center gap-1 bg-gray-100 text-gray-600 px-4 py-2.5 rounded-xl hover:bg-gray-200">
                    <X size={18} /> Cancel
                  </button>
                  <button onClick={updateProfile} className="flex items-center gap-1 bg-green-600 text-white px-5 py-2.5 rounded-xl hover:bg-green-700 shadow-lg shadow-green-100">
                    <Save size={18} /> Save
                  </button>
                </div>
              )}
            </div>

            {/* Details Table */}
            <div className="grid grid-cols-1 gap-1 border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              {/* Name */}
              <div className="flex flex-col sm:flex-row sm:items-center p-5 bg-gray-50/50">
                <div className="sm:w-1/3 flex items-center gap-2 text-gray-500 font-semibold mb-1 sm:mb-0 text-sm uppercase tracking-wider">
                  <UserIcon size={16} className="text-indigo-400" /> Full Name
                </div>
                <div className="sm:w-2/3">
                  {isEdit ? (
                    <input type="text" className="w-full bg-white border border-gray-200 px-4 py-2 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                      value={user?.name || ""} onChange={(e) => setUser(prev => ({ ...prev, name: e.target.value }))} />
                  ) : (
                    <span className="text-gray-800 font-medium">{user?.name}</span>
                  )}
                </div>
              </div>

              {/* Phone */}
              <div className="flex flex-col sm:flex-row sm:items-center p-5 bg-white">
                <div className="sm:w-1/3 flex items-center gap-2 text-gray-500 font-semibold mb-1 sm:mb-0 text-sm uppercase tracking-wider">
                  <Phone size={16} className="text-indigo-400" /> Contact Number
                </div>
                <div className="sm:w-2/3">
                  {isEdit ? (
                    <input type="text" className="w-full bg-gray-50 border border-gray-200 px-4 py-2 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                      value={user?.phone || ""} onChange={(e) => setUser(prev => ({ ...prev, phone: e.target.value }))} />
                  ) : (
                    <span className="text-gray-800 font-medium">{user?.phone || "Not Set"}</span>
                  )}
                </div>
              </div>

              {/* Gender */}
              <div className="flex flex-col sm:flex-row sm:items-center p-5 bg-gray-50/50">
                <div className="sm:w-1/3 flex items-center gap-2 text-gray-500 font-semibold mb-1 sm:mb-0 text-sm uppercase tracking-wider">
                  <UserIcon size={16} className="text-indigo-400" /> Gender
                </div>
                <div className="sm:w-2/3">
                  {isEdit ? (
                    <select className="w-full bg-white border border-gray-200 px-4 py-2 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                      value={user?.gender || ""} onChange={(e) => setUser(prev => ({ ...prev, gender: e.target.value }))}>
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  ) : (
                    <span className="text-gray-800 font-medium">{user?.gender || "Not Set"}</span>
                  )}
                </div>
              </div>

              {/* DOB */}
              <div className="flex flex-col sm:flex-row sm:items-center p-5 bg-white">
                <div className="sm:w-1/3 flex items-center gap-2 text-gray-500 font-semibold mb-1 sm:mb-0 text-sm uppercase tracking-wider">
                  <Calendar size={16} className="text-indigo-400" /> Date of Birth
                </div>
                <div className="sm:w-2/3">
                  {isEdit ? (
                    <input type="date" className="w-full bg-gray-50 border border-gray-200 px-4 py-2 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                      value={user?.dob || ""} onChange={(e) => setUser(prev => ({ ...prev, dob: e.target.value }))} />
                  ) : (
                    <span className="text-gray-800 font-medium">{user?.dob || "Not Set"}</span>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
