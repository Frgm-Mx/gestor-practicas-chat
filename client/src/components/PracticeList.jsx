import PracticeCard from './PracticeCard.jsx';

function PracticeList({ practicas, onDelete }) {
  if (practicas.length === 0) {
    return (
      <div className="empty-state">
        <p>📋 No hay prácticas registradas todavía.</p>
        <p>Usa el formulario para añadir la primera.</p>
      </div>
    );
  }

  return (
    <section className="practice-list">
      <h2>Prácticas registradas ({practicas.length})</h2>
      <div className="cards-grid">
        {practicas.map((p) => (
          <PracticeCard key={p.id} practica={p} onDelete={onDelete} />
        ))}
      </div>
    </section>
  );
}

export default PracticeList;
