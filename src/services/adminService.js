import api from "../api/axios";

export const getCinicInfo = async () => {
    return api.get("/admin/clinic");
}

export const getUserInfo = async () => {
    return api.get("/admin/users");
}

export const addUser = async (data) => {
    return api.post("/admin/users", data);
}
