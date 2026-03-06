export const QUERY_CATALOG = [
  { id: "Q1", label: "Insert", panel: "Data Actions", endpoint: "POST /api/updates" },
  { id: "Q2", label: "Update", panel: "Data Actions", endpoint: "PATCH /api/countries/:name" },
  { id: "Q3", label: "Delete", panel: "Data Actions", endpoint: "DELETE /api/events/:eventId" },
  { id: "Q4", label: "Selection", panel: "Filter & Query", endpoint: "POST /api/queries/selection-updates" },
  { id: "Q5", label: "Projection", panel: "Filter & Query", endpoint: "POST /api/queries/project-countries" },
  { id: "Q6", label: "Join", panel: "Filter & Query", endpoint: "POST /api/queries/join-country-events" },
  { id: "Q7", label: "Group By", panel: "Analytics", endpoint: "GET /api/analytics/disaster-type-summary" },
  { id: "Q8", label: "Having", panel: "Analytics", endpoint: "GET /api/analytics/high-impact-countries" },
  { id: "Q9", label: "Nested Group By", panel: "Analytics", endpoint: "GET /api/analytics/most-costly-type" },
  { id: "Q10", label: "Division", panel: "Analytics", endpoint: "POST /api/analytics/division-countries-by-types" }
];
