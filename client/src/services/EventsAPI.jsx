const API_URL = 'http://localhost:3001/api'

export function getAllEvents() {
  return fetch(`${API_URL}/events`).then(res => res.json())
}

export function getEventsByLocationId(locationId) {
  return fetch(`${API_URL}/locations/${locationId}/events`).then(res => res.json())
}
