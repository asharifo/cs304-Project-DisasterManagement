import { useState } from "react";

export default function useSelectedEvent() {
  // TODO: Extend this hook with timeline-fetch lifecycle.
  const [selectedEventId, setSelectedEventId] = useState(null);

  return {
    selectedEventId,
    setSelectedEventId
  };
}
