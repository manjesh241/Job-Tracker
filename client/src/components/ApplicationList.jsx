export default function ApplicationList({ items, onEdit, onDelete }) {
  if (!items.length) return <p>No applications found. Add one above or change the filters.</p>;

  return (
    <ul className="list">
      {items.map((item) => (
        <li key={item._id}>
          <h3>{item.role} at {item.company}</h3>
          <p>
            {item.status}
            {item.deadline && `, due ${new Date(item.deadline).toLocaleDateString(undefined, { timeZone: 'UTC' })}`}
          </p>
          {item.notes && <p>{item.notes}</p>}
          <div className="row">
            <button onClick={() => onEdit(item)}>Edit</button>
            <button onClick={() => onDelete(item)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
