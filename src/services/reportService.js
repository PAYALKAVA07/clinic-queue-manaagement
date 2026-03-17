import api from "../api/axios";

export const getMyReports = async () => {
    return api.get("/reports/my");
}

export const addReport = async (appointmentId, data) => {
    return api.post(`/reports/${appointmentId}`, data);
}
