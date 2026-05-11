import { useState } from 'react';

function PracticeForm({ onAdd, onValidationError }) {
  const [form, setForm] = useState({
    nombre: '',
    tema: '',
    objetivo: '',
    herramientas: '',
    evidencia: '',
    fecha: '',
    dificultad: 'Básico'
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación
    if (!form.nombre || !form.tema || !form.objetivo || !form.fecha) {
      onValidationError('Completa los campos obligatorios: nombre, tema, objetivo y fecha.');
      return;
    }

    const nuevaPractica = {
      ...form,
      id: Date.now(),
      herramientas: form.herramientas.split(',').map((h) => h.trim()).filter(Boolean)
    };

    onAdd(nuevaPractica);

    // Reset
    setForm({
      nombre: '',
      tema: '',
      objetivo: '',
      herramientas: '',
      evidencia: '',
      fecha: '',
      dificultad: 'Básico'
    });
  };

  return (
    <form className="practice-form" onSubmit={handleSubmit}>
      <h2>Registrar nueva práctica</h2>

      <div className="form-group">
        <label>Nombre de la práctica *</label>
        <input
          type="text"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Ej. Práctica de APIs REST"
        />
      </div>

      <div className="form-group">
        <label>Tema *</label>
        <input
          type="text"
          name="tema"
          value={form.tema}
          onChange={handleChange}
          placeholder="Ej. Desarrollo Web"
        />
      </div>

      <div className="form-group">
        <label>Objetivo *</label>
        <textarea
          name="objetivo"
          value={form.objetivo}
          onChange={handleChange}
          placeholder="Lo que se espera lograr..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Herramientas requeridas (separadas por coma)</label>
        <input
          type="text"
          name="herramientas"
          value={form.herramientas}
          onChange={handleChange}
          placeholder="VS Code, Postman, GitHub"
        />
      </div>

      <div className="form-group">
        <label>Evidencia esperada</label>
        <input
          type="text"
          name="evidencia"
          value={form.evidencia}
          onChange={handleChange}
          placeholder="Ej. Reporte PDF + capturas"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Fecha de realización *</label>
          <input
            type="date"
            name="fecha"
            value={form.fecha}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Nivel de dificultad</label>
          <select name="dificultad" value={form.dificultad} onChange={handleChange}>
            <option value="Básico">Básico</option>
            <option value="Intermedio">Intermedio</option>
            <option value="Avanzado">Avanzado</option>
          </select>
        </div>
      </div>

      <button type="submit" className="btn-primary">Guardar práctica</button>
    </form>
  );
}

export default PracticeForm;
