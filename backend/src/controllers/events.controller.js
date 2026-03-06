import {
  fetchMapEvents,
  fetchEventTimeline,
  removeEventCascade
} from "../services/events.service.js";

export async function getMapEvents(_req, res, next) {
  try {
    const data = await fetchMapEvents();
    res.json({ data });
  } catch (err) {
    next(err);
  }
}

export async function getEventTimeline(req, res, next) {
  try {
    const { eventId } = req.params;
    // TODO: Validate eventId format before DB query.
    const data = await fetchEventTimeline(eventId);
    res.json({ data });
  } catch (err) {
    next(err);
  }
}

export async function deleteEventCascadeQ3(req, res, next) {
  try {
    const { eventId } = req.params;
    // TODO: Validate eventId and surface user-friendly FK/cascade errors.
    const data = await removeEventCascade(eventId);
    res.json({ data, message: "Q3 delete placeholder executed." });
  } catch (err) {
    next(err);
  }
}
