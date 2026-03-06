import {
  createSituationUpdate,
  patchCountry,
  selectionUpdates,
  projectionCountries,
  joinCountryEvents,
  aggregateDisasterType,
  aggregateWithHaving,
  nestedAggregateMostCostlyType,
  divisionCountriesByTypes
} from "../services/queries.service.js";

export async function insertSituationUpdateQ1(req, res, next) {
  try {
    // TODO: Validate payload shape and types for SituationUpdate + FK references.
    const data = await createSituationUpdate(req.body);
    res.status(201).json({ data, message: "Q1 insert placeholder executed." });
  } catch (err) {
    next(err);
  }
}

export async function updateCountryQ2(req, res, next) {
  try {
    const { name } = req.params;
    // TODO: Validate allowed updatable columns for Country non-PK fields only.
    const data = await patchCountry(name, req.body);
    res.json({ data, message: "Q2 update placeholder executed." });
  } catch (err) {
    next(err);
  }
}

export async function runSelectionQ4(req, res, next) {
  try {
    const data = await selectionUpdates(req.body);
    res.json({ data, message: "Q4 selection placeholder executed." });
  } catch (err) {
    next(err);
  }
}

export async function runProjectionQ5(req, res, next) {
  try {
    // TODO: Validate requested columns + output order from whitelist.
    const data = await projectionCountries(req.body);
    res.json({ data, message: "Q5 projection placeholder executed." });
  } catch (err) {
    next(err);
  }
}

export async function runJoinQ6(req, res, next) {
  try {
    // TODO: Require at least one user-provided WHERE value.
    const data = await joinCountryEvents(req.body);
    res.json({ data, message: "Q6 join placeholder executed." });
  } catch (err) {
    next(err);
  }
}

export async function runGroupByQ7(_req, res, next) {
  try {
    const data = await aggregateDisasterType();
    res.json({ data, message: "Q7 GROUP BY placeholder executed." });
  } catch (err) {
    next(err);
  }
}

export async function runHavingQ8(_req, res, next) {
  try {
    const data = await aggregateWithHaving();
    res.json({ data, message: "Q8 HAVING placeholder executed." });
  } catch (err) {
    next(err);
  }
}

export async function runNestedGroupByQ9(_req, res, next) {
  try {
    const data = await nestedAggregateMostCostlyType();
    res.json({ data, message: "Q9 nested aggregation placeholder executed." });
  } catch (err) {
    next(err);
  }
}

export async function runDivisionQ10(req, res, next) {
  try {
    // TODO: Validate selected disaster types input for division query.
    const data = await divisionCountriesByTypes(req.body);
    res.json({ data, message: "Q10 division placeholder executed." });
  } catch (err) {
    next(err);
  }
}
