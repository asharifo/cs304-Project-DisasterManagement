// TODO: Each service function should load/execute SQL from src/sql/q*.sql.
// TODO: Add strict validation/sanitization before SQL execution.
// TODO: Ensure Oracle bind variables are used for user inputs.

export async function createSituationUpdate(payload) {
  // Q1 -> src/sql/q1_insert.sql
  return { received: payload, sqlFile: "q1_insert.sql" };
}

export async function patchCountry(name, payload) {
  // Q2 -> src/sql/q2_update.sql
  return { countryName: name, updates: payload, sqlFile: "q2_update.sql" };
}

export async function selectionUpdates(payload) {
  // Q4 -> src/sql/q4_selection.sql
  return { filters: payload, sqlFile: "q4_selection.sql", rows: [] };
}

export async function projectionCountries(payload) {
  // Q5 -> src/sql/q5_projection.sql
  return { projection: payload, sqlFile: "q5_projection.sql", rows: [] };
}

export async function joinCountryEvents(payload) {
  // Q6 -> src/sql/q6_join.sql
  return { joinFilter: payload, sqlFile: "q6_join.sql", rows: [] };
}

export async function aggregateDisasterType() {
  // Q7 -> src/sql/q7_groupby.sql
  return { sqlFile: "q7_groupby.sql", rows: [] };
}

export async function aggregateWithHaving() {
  // Q8 -> src/sql/q8_having.sql
  return { sqlFile: "q8_having.sql", rows: [] };
}

export async function nestedAggregateMostCostlyType() {
  // Q9 -> src/sql/q9_nested_groupby.sql
  return { sqlFile: "q9_nested_groupby.sql", rows: [] };
}

export async function divisionCountriesByTypes(payload) {
  // Q10 -> src/sql/q10_division.sql
  return { selectedTypes: payload, sqlFile: "q10_division.sql", rows: [] };
}
