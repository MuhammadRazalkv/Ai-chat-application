const API_URL = import.meta.env.VITE_API_URL;

export const createAnonymousToken = async (): Promise<string> => {
  const response = await fetch(`${API_URL}/api/auth/anonymous`, {
    method: 'POST',
  });

  if (!response.ok) {
    throw new Error('Failed to initialize authentication');
  }

  const result = await response.json();

  localStorage.setItem('accessToken', result.data.token);

  return result.data.token;
};