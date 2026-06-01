import { certificates } from './mockData.js';

export async function listCertificates() {
  return certificates;
}

export async function saveCertificate(payload) {
  return { id: payload.id || Date.now(), ...payload };
}
