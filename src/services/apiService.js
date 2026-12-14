import api from "../api/axiosInstance";

const ENDPOINT = "/users";

export const getUsers = async () => {
    const response = await api.get(ENDPOINT);
    return response.data;
}

export const createUser = async (data) => {
    const response = await api.post(ENDPOINT, data);
    return response.data;
}

export const updateUser = async (id, data) => {
    const response = await api.put(`${ENDPOINT}/${id}`, data);
    return response.data;
}

export const deleteUser = async (id) => {
    const response = await api.delete(`${ENDPOINT}/${id}`);
    return response.data;
}