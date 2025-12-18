import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import ConfirmModal from "../components/ConfirmModal";

const Appointments = () => {
  const { backendUrl, token, getDoctorsData, currencySymbol } =
    useContext(AppContext);

  const [appointments, setAppointments] = useState([]);
  const [modalContext, setModalContext] = useState(null);

  const formatDateString = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(
        backendUrl + "/api/user/appointments",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAppointments(data); // ধরছি backend সরাসরি list of appointments দিচ্ছে
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch appointments"
      );
    }
  };

  const cancelAppointment = async (appointmentId) => {
    try {
      await axios.post(
        `${backendUrl}/api/user/appointments/${appointmentId}/cancel`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Appointment cancelled successfully");
      getUserAppointments();
      getDoctorsData();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to cancel appointment"
      );
    }
  };

  const makePayment = async (appointmentId, amount = 0, method = "ONLINE") => {
    try {
      await axios.post(
        `${backendUrl}/api/user/payments`,
        { appointment_id: appointmentId, amount, method },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Payment successful");
      getUserAppointments();
      setModalContext(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to make payment");
    }
  };

  const handlePayClick = (appointment) => {
    setModalContext({ type: "payment", appointment });
  };

  const handleCancelClick = (appointment) => {
    setModalContext({ type: "cancel", appointment });
  };

  useEffect(() => {
    if (token) {
      getUserAppointments();
    }
  }, [token]);

  return (
    <div className="mt-12">
      <p className="pb-3 font-medium text-zinc-700 border-b">My Appointments</p>

      <div className="space-y-4 mt-4">
        {appointments.map((appt) => {
          const paymentPending = appt.payment_status === "PENDING";
          const paymentCompleted = appt.payment_status === "COMPLETED";

          return (
            <div
              key={appt.id}
              className="grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b items-center"
            >
              <div>
                <img
                  className="w-32 h-32 bg-indigo-50 rounded object-cover"
                  src={appt.doctor_image || "/default-doctor.png"}
                  alt={appt.doctor_name}
                />
              </div>

              <div className="md:flex-1 text-sm text-zinc-600">
                <p className="text-neutral-800 font-semibold">
                  {appt.doctor_name}
                </p>
                <p>{appt.speciality}</p>
                {appt.address && (
                  <>
                    <p className="text-zinc-700 font-medium mt-1">Address:</p>
                    <p className="text-xs">{appt.address.line1}</p>
                    <p className="text-xs">{appt.address.line2}</p>
                  </>
                )}
                <p className="text-xs mt-1">
                  <span className="text-sm text-neutral-700 font-medium">
                    Date & Time:
                  </span>{" "}
                  {formatDateString(appt.appointment_date)} | {appt.appointment_time}
                </p>
              </div>

              <div className="flex flex-col gap-2 justify-end">
                {/* Payment Button */}
                {paymentPending && !appt.cancelled && !appt.isCompleted && (
                  <button
                    onClick={() => handlePayClick(appt)}
                    className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    Pay ${appt.fees || 0}
                  </button>
                )}

                {paymentCompleted && (
                  <button className="text-sm text-white bg-green-500 text-center sm:min-w-48 py-2 border border-green-500 rounded">
                    Payment Completed
                  </button>
                )}

                {/* Cancel Button */}
                {!appt.cancelled && !appt.isCompleted && (
                  <button
                    onClick={() => handleCancelClick(appt)}
                    className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300"
                  >
                    Cancel Appointment
                  </button>
                )}

                {appt.cancelled && !appt.isCompleted && (
                  <button className="text-sm text-red-500 text-center sm:min-w-48 py-2 border border-red-500 rounded">
                    Appointment Cancelled
                  </button>
                )}

                {appt.isCompleted && (
                  <button className="text-sm text-green-500 text-center sm:min-w-48 py-2 border border-green-500 rounded">
                    Appointment Completed
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Global Modal */}
      {modalContext && (
        <ConfirmModal
          title={
            modalContext.type === "payment"
              ? "Confirm Payment"
              : "Cancel Appointment"
          }
          message={
            modalContext.type === "payment"
              ? `Do you want to pay ${currencySymbol}${modalContext.appointment.fees || 0}?`
              : "Are you sure you want to cancel this appointment?"
          }
          confirmText={
            modalContext.type === "payment" ? "Pay Now" : "Yes, Cancel"
          }
          cancelText={modalContext.type === "payment" ? "Cancel" : "No"}
          onConfirm={() => {
            if (modalContext.type === "payment") {
              makePayment(modalContext.appointment.id, modalContext.appointment.fees || 0);
            } else {
              cancelAppointment(modalContext.appointment.id);
            }
            setModalContext(null);
          }}
          onCancel={() => setModalContext(null)}
        />
      )}
    </div>
  );
};

export default Appointments;
