import { API_BASE_URL } from '../utils/constants';

const headers = { 'Content-Type': 'application/json' };

export async function getAll() {
  const res = await fetch(API_BASE_URL, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch data');
  return res.json();
}

export async function getById(id) {
  const res = await fetch(`${API_BASE_URL}/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch todo');
  return res.json();
}

export async function create(todo) {
  const res = await fetch(API_BASE_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify(todo),
  });
  return res.json();
}

export async function update(id, updates) {
  const res = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'PUT',
    headers,
    body: JSON.stringify(updates),
  });
  return res.json();
}

export async function remove(id) {
  await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
}
