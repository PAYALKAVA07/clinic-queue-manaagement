import api from "../api/axios";

export const getDoctorQueue = async () => {
    return api.get("/doctor/queue");
}
