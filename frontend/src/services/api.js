import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authAPI = {
  signup: (userData) => api.post('/auth/signup', userData),
  login: (credentials) => api.post('/auth/login', credentials),
};

export const appointmentAPI = {
  getPhysiotherapists: () => api.get('/appointments/physiotherapists'),
  bookAppointment: (bookingData) => api.post('/appointments/book', bookingData),
  getUserAppointments: (userId) => api.get(`/appointments/user/${userId}`),
  getPhysiotherapistAppointments: (physioId) => api.get(`/appointments/physio/${physioId}`),
  updateAppointmentStatus: (appointmentId, status) => api.put(`/appointments/${appointmentId}/status?status=${status}`),
  updateAppointmentStatusesByTime: () => api.post('/appointments/update-statuses'),
  getAvailableSlots: (physiotherapistId, date) => api.get(`/appointments/available-slots/${physiotherapistId}?date=${date}`),
};

export const ratingAPI = {
  submitRating: (ratingData) => api.post('/ratings/submit', ratingData),
  getPhysiotherapistRatings: (physiotherapistId, page = 0, size = 5) => 
    api.get(`/ratings/physiotherapist/${physiotherapistId}?page=${page}&size=${size}`),
  getAverageRating: (physiotherapistId) => api.get(`/ratings/physiotherapist/${physiotherapistId}/average`),
  getTotalRatings: (physiotherapistId) => api.get(`/ratings/physiotherapist/${physiotherapistId}/total`),
  getUserRatingForAppointment: (userId, appointmentId) => 
    api.get(`/ratings/user/${userId}/appointment/${appointmentId}`),
  updateRating: (ratingId, ratingData) => api.put(`/ratings/${ratingId}`, ratingData),
};

export default api;