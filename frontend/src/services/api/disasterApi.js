const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001/api";

async function request(path, options = {}) {
  // TODO: Add auth headers if needed.
  // TODO: Centralize fetch error handling and response parsing.
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });

  if (!response.ok) {
    const message = `Request failed: ${response.status}`;
    throw new Error(message);
  }

  return response.json();
}

// Map + timeline endpoints
export const fetchMapEvents = () => request("/events/map");
export const fetchEventTimeline = (eventId) => request(`/events/${eventId}/timeline`);

// Q1-Q3 endpoints
export const insertSituationUpdate = (payload) =>
  request("/updates", { method: "POST", body: JSON.stringify(payload) });

export const updateCountry = (countryName, payload) =>
  request(`/countries/${encodeURIComponent(countryName)}`, {
    method: "PATCH",
    body: JSON.stringify(payload)
  });

export const deleteEventCascade = (eventId) =>
  request(`/events/${eventId}`, { method: "DELETE" });

// Q4-Q6 endpoints
export const runSelectionQuery = (payload) =>
  request("/queries/selection-updates", {
    method: "POST",
    body: JSON.stringify(payload)
  });

export const runProjectionQuery = (payload) =>
  request("/queries/project-countries", {
    method: "POST",
    body: JSON.stringify(payload)
  });

export const runJoinQuery = (payload) =>
  request("/queries/join-country-events", {
    method: "POST",
    body: JSON.stringify(payload)
  });

// Q7-Q10 endpoints
export const runGroupByQuery = () => request("/analytics/disaster-type-summary");
export const runHavingQuery = () => request("/analytics/high-impact-countries");
export const runNestedGroupByQuery = () => request("/analytics/most-costly-type");
export const runDivisionQuery = (payload) =>
  request("/analytics/division-countries-by-types", {
    method: "POST",
    body: JSON.stringify(payload)
  });
