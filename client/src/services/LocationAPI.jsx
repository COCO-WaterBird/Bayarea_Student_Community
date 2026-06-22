const API_URL = 'http://localhost:3001/api'

export function getAllLocations() {
  return fetch(`${API_URL}/locations`).then(res => res.json())
}

export function getLocationById(id) {
  return fetch(`${API_URL}/locations/${id}`).then(res => res.json())
}
