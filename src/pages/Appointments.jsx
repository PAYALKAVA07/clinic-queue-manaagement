import { useEffect, useState } from "react";
import { getMyAppointments } from "../services/appointmentService";

function Appointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const res = await getMyAppointments();
      setAppointments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-3">
      <h2>My Appointments</h2>
      <div className="row">
        {appointments.length === 0 && (
          <div className="col-12">
            <div className="alert alert-info">No appointments found.</div>
          </div>
        )}
        {appointments.map((appointment) => (
          <div key={appointment.id} className="col-md-4">
            <div className="card p-3 mb-3 shadow-sm">
              <h5>{appointment.patientName}</h5>
              <p>
                {appointment.date} at {appointment.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Appointments;
