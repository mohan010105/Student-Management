import api from './api';

export const getNotifications = async () => {
    const response = await api.get('/notifications');
    return response.data;
};

export const approveNotification = async (id) => {
    const response = await api.put(`/notifications/${id}/approve`);
    return response.data;
};

export const rejectNotification = async (id) => {
    const response = await api.put(`/notifications/${id}/reject`);
    return response.data;
};
