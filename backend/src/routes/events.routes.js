import { Router } from "express";
import {
  getMapEvents,
  getEventTimeline,
  deleteEventCascadeQ3
} from "../controllers/events.controller.js";

const router = Router();

// Core map/timeline endpoints
router.get("/map", getMapEvents);
router.get("/:eventId/timeline", getEventTimeline);

// Q3: Delete with cascade behavior
router.delete("/:eventId", deleteEventCascadeQ3);

export default router;
