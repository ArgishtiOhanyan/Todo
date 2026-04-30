export default function TodoItem(props) {
  return (
    <div>
      <p>
        {props.item.title}
      </p>

      <button onClick={() => props.onComplete(props.item.id)}>
        Complete
      </button>

      <button onClick={() => props.onDelete(props.item.id)}>
        Delete
      </button>
    </div>
  );
}