import type { Cita } from '../types';
import { HORARIOS_VALIDOS } from '../utils/validaciones';

interface Props {
  citas: Cita[];
  fechaSeleccionada: string;
  onCambiarFecha: (fecha: string) => void;
  onAgregar: (fecha: string, hora: string) => void;
  onMarcarAtendida: (id: string) => void;
}

function formatearFecha(fecha: string) {
  if (!fecha) return '';
  const [anio, mes, dia] = fecha.split('-');
  return `${dia}/${mes}/${anio}`;
}

export default function Agenda({
  citas,
  fechaSeleccionada,
  onCambiarFecha,
  onAgregar,
  onMarcarAtendida
}: Props) {
  const citasDelDia = citas.filter((cita) => cita.fecha === fechaSeleccionada);

  return (
    <section className="page">
      <div className="section-head section-head--row">
        <div>
          <span className="section-tag">Agenda</span>
          <h2>Agenda del estudio</h2>
          <p>Consulta y organiza las citas del día.</p>
        </div>

        <div className="field field--date-filter">
          <label>Selecciona el día</label>
          <input
            type="date"
            value={fechaSeleccionada}
            onChange={(e) => onCambiarFecha(e.target.value)}
          />
        </div>
      </div>

      <div className="agenda-board">
        <div className="agenda-board__header">
          <h3>{formatearFecha(fechaSeleccionada)}</h3>
          <span>{citasDelDia.length} cita(s) registradas</span>
        </div>

        <div className="agenda-list">
          {HORARIOS_VALIDOS.map(({ value, label }) => {
            const cita = citasDelDia.find((item) => item.hora === value);

            if (cita) {
              return (
                <div className="agenda-slot agenda-slot--occupied" key={value}>
                  <div className="agenda-slot__time">{label}</div>

                  <div className="agenda-slot__content">
                    <div className={`agenda-cita agenda-cita--${cita.estado}`}>
                      <div className="agenda-cita__top">
                        <span className="agenda-cita__badge">
                          {cita.estado === 'completada' ? 'Atendida' : 'Pendiente'}
                        </span>

                        {cita.estado === 'pendiente' && (
                          <button
                            type="button"
                            className="btn btn--mini"
                            onClick={() => onMarcarAtendida(cita.id)}
                          >
                            Marcar como atendida
                          </button>
                        )}
                      </div>

                      <h4>{cita.nombre}</h4>
                      <p><strong>Servicio:</strong> {cita.servicio}</p>
                      <p><strong>Diseño:</strong> {cita.diseno}</p>
                      <p><strong>Precio:</strong> ${cita.precio}</p>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div className="agenda-slot agenda-slot--free" key={value}>
                <div className="agenda-slot__time">{label}</div>

                <div className="agenda-slot__content">
                  <div className="agenda-free-card">
                    <span className="agenda-free-card__label">Horario libre</span>

                    <button
                      className="btn btn--ghost"
                      type="button"
                      onClick={() => onAgregar(fechaSeleccionada, value)}
                    >
                      + Agregar cita
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}