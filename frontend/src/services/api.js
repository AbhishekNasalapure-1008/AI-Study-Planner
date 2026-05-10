import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Helper to get subjects
export const getSubjects = (userId) => api.get(`/subjects/?user_id=${userId}`);
export const createSubject = (subjectData) => api.post('/subjects/', subjectData);
export const deleteSubject = (id) => api.delete(`/subjects/${id}`);

// Helper to get topics
export const getTopics = (userId, subjectId) => {
    let url = `/topics/?user_id=${userId}`;
    if (subjectId) url += `&subject_id=${subjectId}`;
    return api.get(url);
};
export const createTopic = (topicData) => api.post('/topics/', topicData);
export const updateTopic = (id, updates) => api.patch(`/topics/${id}`, updates);
export const deleteTopic = (id) => api.delete(`/topics/${id}`);

export default api;
