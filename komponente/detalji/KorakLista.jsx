export default function KorakLista({ koraci }) {
  return (
    <ol className="list-decimal pl-5 space-y-1">
      {koraci.map((k, i) => (
        <li key={i}>{k}</li>
      ))}
    </ol>
);
}