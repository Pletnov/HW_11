const API_URL = import.meta.env.VITE_API_URL

export async function request(path, options = {}) {
  let response;
 
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('Не вдалося зʼєднатися з сервером. Перевірте, чи запущено API.');
  }
 
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error?.message || data.message || 'Помилка запиту')
  }
 
  return data && data.success !== undefined ? data.data : data
}
