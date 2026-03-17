import api from "../api/axios";

export const getQueue = async () => {
    return api.get("/queue");
}

export const updateQueue = async (id, queueData) => {
    return api.patch(`/queue/${id}`, queueData);
}

