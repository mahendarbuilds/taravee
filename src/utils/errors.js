export function apiErrorMessage(error, fallback) {
  const serverMessage = error && error.response && error.response.data && error.response.data.message;
  if (typeof serverMessage === 'string' && serverMessage.trim()) return serverMessage.trim();
  if (error && error.code === 'ECONNABORTED') return 'The request timed out. Please try again.';
  if (error && error.message === 'Network Error') {
    return 'Could not reach Taravee Studio. Check your connection and try again.';
  }
  return fallback;
}
