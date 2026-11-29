import { request } from './request'

const path = "/api/category";

// GET /api/category
export function getCategories() {
  return request(path);
}

// POST /api/category
export function createCategory(category) {
  return request(path, {
    method: 'POST',
    body: JSON.stringify(category),
  });
}

// DELETE /api/category/:id
export function deleteCategory(id) {
  return request(`${path}/${id}`, {
    method: 'DELETE',
  });
}

// PATCH /api/category/:id
export function updateCategory(id, category) {
  return request(`${path}/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(category),
  });
}

export function getCategory(id) {
  return request(`${path}/${id}`)
}
