const API_BASE = import.meta.env.VITE_API_URL || '/api';

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.error || 'Request failed');
    error.status = response.status;
    throw error;
  }

  return payload.data;
};

export const fetchQuestions = () => request('/questions');

export const createQuestion = (formValues) =>
  request('/questions', {
    method: 'POST',
    body: JSON.stringify(formValues),
  });

export const submitAnswer = (questionId, payload) =>
  request(`/questions/${questionId}/answers`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const resolveQuestion = (questionId) =>
  request(`/questions/${questionId}/resolve`, {
    method: 'POST',
  });

