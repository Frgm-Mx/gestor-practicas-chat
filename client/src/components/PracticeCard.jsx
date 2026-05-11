import ResourceTag from './ResourceTag.jsx';

function PracticeCard({ practica, onDelete }) {
  const colorDificultad = {
    'Básico': '#28a745',
    'Intermedio': '#ffc107',
    'Avanzado': '#dc3545'
  };

  return (
    <article className="practice-card">
      <div className="card-header">
        <h3>{practica.nombre}</h3>
        <span
          className="badge-dificultad"
          style={{ backgroundColor: colorDificultad[practica.dificultad] }}
        >
          {practica.dificultad}
        </span>
      </div>

      <p><strong>Tema:</strong> {practica.tema}</p>
      <p><strong>Objetivo:</strong> {practica.objetivo}</p>
      {practica.evidencia && (
        <p><strong>Evidencia:</strong> {practica.evidencia}</p>
      )}
      <p><strong>Fecha:</strong> {practica.fecha}</p>

      {practica.herramientas?.length > 0 && (
        <div className="resources">
          <strong>Recursos:</strong>
          <div className="resource-tags">
            {practica.herramientas.map((h, i) => (
              <ResourceTag key={i} resource={h} />
            ))}
          </div>
        </div>
      )}

      <button className="btn-delete" onClick={() => onDelete(practica.id)}>
        🗑️ Eliminar
      </button>
    </article>
  );
}

export default PracticeCard;
