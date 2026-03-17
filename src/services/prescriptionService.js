import api from "../api/axios";

export const getMyPrescriptions = async () => {
    return api.get("/prescriptions/my");
}

export const addPrescription = async (appointmentId, data) => {
    return api.post(`/prescriptions/${appointmentId}`, data);
}