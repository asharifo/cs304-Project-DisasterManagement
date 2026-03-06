export default function FilterPanel() {
  // TODO (Q4): Build dynamic selection UI with unlimited AND/OR clauses.
  // TODO (Q5): Allow selecting any Country columns and custom output order.
  // TODO (Q6): Collect join-filter values (country, date range, etc.).
  // TODO: Submit to query endpoints and render result previews.

  return (
    <section className="panel">
      <h2>Filter & Query Panel</h2>
      <p>TODO: Selection, projection, and join controls go here.</p>
      <div className="button-row">
        <button type="button">Run Q4 Selection</button>
        <button type="button">Run Q5 Projection</button>
        <button type="button">Run Q6 Join</button>
      </div>
    </section>
  );
}
