import { request } from './request';

const path = "/api/product";

// GET /api/product
export function getProducts() {
  return request(path);
}

// POST /api/product
export function createProduct(product) {
  return request(path, {
    method: 'POST',
    body: JSON.stringify(product),
  });
}

// DELETE /api/product/:id
export function deleteProduct(id) {
  return request(`${path}/${id}`, {
    method: 'DELETE',
  });
}

// PATCH /api/product/:id
export function updateProduct(id, product) {
  return request(`${path}/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(product),
  });
}

export function getProduct(id) {
  return request(`${path}/${id}`)
}