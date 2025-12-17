function Card({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div className="card-body">{children}</div>
    </div>
  );
}

export default function CardUsage() {
  return (
    <Card title="JSX Topic">
      <p>We are learning JSX today.</p>
    </Card>
  );
}
