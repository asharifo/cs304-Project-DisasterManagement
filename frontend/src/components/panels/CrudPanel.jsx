export default function CrudPanel() {
  // TODO (Q1): Add form to insert SituationUpdate with FK handling feedback.
  // TODO (Q2): Add Country update form supporting any non-PK attributes.
  // TODO (Q3): Add event delete action with cascade-aware confirmation.
  // TODO: Show success/failure notifications after each write action.

  return (
    <section className="panel">
      <h2>Data Actions Panel</h2>
      <p>TODO: Insert, update, and delete workflows go here.</p>
      <div className="button-row">
        <button type="button">Run Q1 Insert</button>
        <button type="button">Run Q2 Update</button>
        <button type="button">Run Q3 Delete</button>
      </div>
    </section>
  );
}
