import { events } from './mockData.js';

export async function listEvents() {
  return events;
}

export async function getEventById(id) {
  return events.find((event) => String(event.id) === String(id)) || events[0];
}

export async function saveEvent(payload) {
  return { id: payload.id || Date.now(), ...payload };
}
