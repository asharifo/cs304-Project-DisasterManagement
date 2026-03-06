export async function fetchMapEvents() {
  // TODO: Implement SQL for GET /api/events/map.
  // TODO: Use bind variables and map response to marker schema.
  // SQL source reference: create final map query file if desired.
  return [
    {
      eventId: "TODO-EVENT-ID",
      eventName: "Placeholder Event",
      disasterType: "Flood",
      lat: 49.2827,
      lng: -123.1207,
      latestUpdateDate: "2026-03-06"
    }
  ];
}

export async function fetchEventTimeline(eventId) {
  // TODO: Implement SQL for GET /api/events/:eventId/timeline.
  // TODO: Join SituationUpdate + ImpactStat + ResponseAction + type-specific table.
  return {
    eventId,
    updates: []
  };
}

export async function removeEventCascade(eventId) {
  // TODO (Q3): Execute delete on DisasterEvent with cascade-aware behavior.
  // TODO: Return affected-row metadata for user verification.
  return {
    eventId,
    deleted: false,
    notes: "Placeholder only; no DB mutation yet."
  };
}
