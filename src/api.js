// Talks to the Spring Boot REST API. In development, Vite's proxy (see
// vite.config.js) forwards "/api/..." to http://localhost:8080/api/...
// In production, build this app and copy dist/ into the Spring Boot
// project's src/main/resources/static/ folder so it's served from the
// same origin as the API — see README.md.
const API_BASE = "/api";

async function apiRequest(path, options = {}) {
  const res = await fetch(API_BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...options
  });

  let data = null;
  try { data = await res.json(); } catch (e) { /* no JSON body */ }

  if (!res.ok) {
    const message = (data && data.message) ? data.message : `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data;
}

export const api = {
  signup: (payload) => apiRequest("/auth/signup", { method: "POST", body: JSON.stringify(payload) }),
  login: (payload) => apiRequest("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  getSubjects: (semester, branch) =>
    apiRequest(`/subjects?semester=${encodeURIComponent(semester)}&branch=${encodeURIComponent(branch)}`),
  enroll: (studentId, subjectIds) =>
    apiRequest("/enrollments", { method: "POST", body: JSON.stringify({ studentId, subjectIds }) }),
  getEnrolled: (studentId) => apiRequest(`/enrollments/student/${studentId}`)
};

const STORAGE_KEY = "mru_student";

export function getCurrentStudent() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function setCurrentStudent(student) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(student));
}

export function clearCurrentStudent() {
  localStorage.removeItem(STORAGE_KEY);
}
