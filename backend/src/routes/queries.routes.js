import { Router } from "express";
import {
  insertSituationUpdateQ1,
  updateCountryQ2,
  runSelectionQ4,
  runProjectionQ5,
  runJoinQ6,
  runGroupByQ7,
  runHavingQ8,
  runNestedGroupByQ9,
  runDivisionQ10
} from "../controllers/queries.controller.js";

const router = Router();

// Q1/Q2 write operations
router.post("/updates", insertSituationUpdateQ1);
router.patch("/countries/:name", updateCountryQ2);

// Q4-Q6 non-hardcoded queries
router.post("/queries/selection-updates", runSelectionQ4);
router.post("/queries/project-countries", runProjectionQ5);
router.post("/queries/join-country-events", runJoinQ6);

// Q7-Q10 hardcoded analytics
router.get("/analytics/disaster-type-summary", runGroupByQ7);
router.get("/analytics/high-impact-countries", runHavingQ8);
router.get("/analytics/most-costly-type", runNestedGroupByQ9);
router.post("/analytics/division-countries-by-types", runDivisionQ10);

export default router;
