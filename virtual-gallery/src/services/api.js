import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8080',
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
    'User-Agent': 'VirtualGallery/1.0'
  }
});

apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const api = {
  users: {
    getAll: () => apiClient.get('/users'),
    getById: (id) => apiClient.get(`/users/${id}`),
    create: (data) => apiClient.post('/users', data),
    update: (id, data) => apiClient.put(`/users/${id}`, data),
    delete: (id) => apiClient.delete(`/users/${id}`),
  },

  academicDegrees: {
    getAll: () => apiClient.get('/academic-degrees'),
    getById: (id) => apiClient.get(`/academic-degrees/${id}`),
    create: (data) => apiClient.post('/academic-degrees', data),
    update: (id, data) => apiClient.put(`/academic-degrees/${id}`, data),
    delete: (id) => apiClient.delete(`/academic-degrees/${id}`),
    getAllDeleted: () => apiClient.get('/academic-degrees/deleted'),
    recover: (id) => apiClient.put(`/academic-degrees/deleted/${id}`),
  },

  academicTitles: {
    getAll: () => apiClient.get('/academic-titles'),
    getById: (id) => apiClient.get(`/academic-titles/${id}`),
    create: (data) => apiClient.post('/academic-titles', data),
    update: (id, data) => apiClient.put(`/academic-titles/${id}`, data),
    delete: (id) => apiClient.delete(`/academic-titles/${id}`),
    getAllDeleted: () => apiClient.get('/academic-titles/deleted'),
    recover: (id) => apiClient.put(`/academic-titles/deleted/${id}`),
  },

  educationSubjects: {
    getAll: () => apiClient.get('/education-subjects'),
    getById: (id) => apiClient.get(`/education-subjects/${id}`),
    create: (data) => apiClient.post('/education-subjects', data),
    update: (id, data) => apiClient.put(`/education-subjects/${id}`, data),
    delete: (id) => apiClient.delete(`/education-subjects/${id}`),
    getAllDeleted: () => apiClient.get('/education-subjects/deleted'),
    recover: (id) => apiClient.put(`/education-subjects/deleted/${id}`),
  },

  jobTitles: {
    getAll: () => apiClient.get('/job-titles'),
    getById: (id) => apiClient.get(`/job-titles/${id}`),
    create: (data) => apiClient.post('/job-titles', data),
    update: (id, data) => apiClient.put(`/job-titles/${id}`, data),
    delete: (id) => apiClient.delete(`/job-titles/${id}`),
    getAllDeleted: () => apiClient.get('/job-titles/deleted'),
    recover: (id) => apiClient.put(`/job-titles/deleted/${id}`),
  },

  outstandingPeople: {
    getAll: (page = 0, size = 10) => apiClient.get('/outstanding-people', { params: { page, size } }),
    getById: (id) => apiClient.get(`/outstanding-people/${id}`),
    create: (data) => apiClient.post('/outstanding-people', data),
    update: (id, data) => apiClient.put(`/outstanding-people/${id}`, data),
    delete: (id) => apiClient.delete(`/outstanding-people/${id}`),
    getAllDeleted: (page = 0, size = 10) => apiClient.get('/outstanding-people/deleted', { params: { page, size } }),
    recover: (id) => apiClient.put(`/outstanding-people/deleted/${id}`),
    getByName: (name, page = 0, size = 10) => apiClient.get('/outstanding-people/search/by-name', { params: { name, page, size } }),
    getBySurname: (surname, page = 0, size = 10) => apiClient.get('/outstanding-people/search/by-surname', { params: { surname, page, size } }),
    getByIdAndSurname: (name, surname, page = 0, size = 10) => apiClient.get('/outstanding-people/search/by-name-and-surname', { params: { name, surname, page, size } }),
    getPhoto: (id) => apiClient.get(`/outstanding-people/${id}/photo`, { responseType: 'blob' }),
    updatePhoto: (id, formData) => apiClient.put(`/outstanding-people/${id}/photo`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
    recognizePhoto: (formData) => apiClient.post('/outstanding-people/recognize', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  },

  achievements: {
    getAll: () => apiClient.get('/achievements'),
    getByPersonId: (personId) => apiClient.get(`/outstanding-people/${personId}/achievements`),
    getById: (id) => apiClient.get(`/achievements/${id}`),
    create: (data) => apiClient.post('/achievements', data),
    update: (id, data) => apiClient.put(`/achievements/${id}`, data),
    delete: (id) => apiClient.delete(`/achievements/${id}`),
    getAllDeleted: () => apiClient.get('/achievements/deleted'),
    recover: (id) => apiClient.put(`/achievements/deleted/${id}`),
  },

  personJobs: {
    getAll: () => apiClient.get('/person-jobs'),
    getById: (id) => apiClient.get(`/person-jobs/${id}`),
    create: (data) => apiClient.post('/person-jobs', data),
    update: (id, data) => apiClient.put(`/person-jobs/${id}`, data),
    delete: (id) => apiClient.delete(`/person-jobs/${id}`),
    getAllDeleted: () => apiClient.get('/person-jobs/deleted'),
    recover: (id) => apiClient.put(`/person-jobs/deleted/${id}`),
    getByPersonId: (personId) => apiClient.get(`/outstanding-people/${personId}/jobs`),
    getCurrentByPersonId: (personId) => apiClient.get(`/outstanding-people/${personId}/jobs/current`),
  },
};

export { apiClient };
