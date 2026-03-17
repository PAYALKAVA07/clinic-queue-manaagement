import api from "../api/axios";

export const getMyAppointments = async () => {
    return api.get("/appointments/my");
}

export const getAppointmentById = async (id) => {
    return api.get(`/appointments/${id}`);
}

export const createAppointment = async (appointmentData) => {
    return api.post("/appointments", appointmentData);
}
