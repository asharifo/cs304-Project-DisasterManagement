export default function AnalyticsPanel() {
  // TODO (Q7): GROUP BY summary query card.
  // TODO (Q8): GROUP BY + HAVING query card.
  // TODO (Q9): Nested aggregation + GROUP BY query card.
  // TODO (Q10): Division query card using selected disaster types.

  return (
    <section className="panel">
      <h2>Analytics Panel</h2>
      <p>TODO: Display advanced query controls/results for Q7-Q10.</p>
      <div className="button-row">
        <button type="button">Run Q7 Group By</button>
        <button type="button">Run Q8 Having</button>
        <button type="button">Run Q9 Nested Group By</button>
        <button type="button">Run Q10 Division</button>
      </div>
    </section>
  );
}
