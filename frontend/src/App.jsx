import DisasterMap from "./components/map/DisasterMap";
import TimelinePanel from "./components/panels/TimelinePanel";
import FilterPanel from "./components/panels/FilterPanel";
import CrudPanel from "./components/panels/CrudPanel";
import AnalyticsPanel from "./components/panels/AnalyticsPanel";

export default function App() {
  // TODO: Keep shared state here for selected event, filters, and query results.
  // TODO: Wire map marker click -> selectedEventId -> timeline fetch.
  // TODO: Wire filter panel -> query endpoints -> map refresh.
  // TODO: Wire CRUD actions -> success/failure notifications + data refresh.

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Disaster Events Dashboard</h1>
        <p>Map-first interface with timeline, query filters, CRUD actions, and analytics.</p>
      </header>

      <main className="app-main">
        <section className="map-section">
          <DisasterMap />
        </section>

        <aside className="side-panel">
          <TimelinePanel />
          <FilterPanel />
          <CrudPanel />
          <AnalyticsPanel />
        </aside>
      </main>
    </div>
  );
}
