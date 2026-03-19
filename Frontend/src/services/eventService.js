import api from './api';

export const getEvents = async () => {
    const response = await api.get('/events');
    return response.data;
};

export const addEvent = async (event) => {
    const response = await api.post('/events', event);
    return response.data;
};

export const updateEvent = async (id, event) => {
    const response = await api.put(`/events/${id}`, event);
    return response.data;
};

export const deleteEvent = async (id) => {
    const response = await api.delete(`/events/${id}`);
    return response.data;
};
