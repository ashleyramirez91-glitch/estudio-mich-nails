import type { Cita } from '../types';

interface Props {
  citas: Cita[];
}

function obtenerHoy() {
  return new Date().toISOString().slice(0, 10);
}

function obtenerServicioTop(citas: Cita[]) {
  if (!citas.length) return 'Sin datos';

  const conteo: Record<string, number> = {};

  citas.forEach((cita) => {
    conteo[cita.servicio] = (conteo[cita.servicio] || 0) + 1;
  });

  return Object.entries(conteo).sort((a, b) => b[1] - a[1])[0][0];
}

export default function Dashboard({ citas }: Props) {
  const hoy = obtenerHoy();

  const citasCompletadasHoy = citas.filter(
    (cita) => cita.fecha === hoy && cita.estado === 'completada'
  );

  const gananciasHoy = citasCompletadasHoy.reduce(
    (acc, cita) => acc + cita.precio,
    0
  );

  const servicioTop = obtenerServicioTop(citas.filter((cita) => cita.estado === 'completada'));

  return (
    <section className="page page--inicio">
      <div className="hero hero--small">
        <div className="hero__content">
          <span className="hero__eyebrow">Estudio Mich Nails</span>
          <h1>Sistema de gestión para uñas</h1>
          <p>
            Registra citas, organiza clientas, genera documentos y revisa informes desde un solo panel.
          </p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <span className="stat-card__icon">💰</span>
          <h3>Ganancias del día</h3>
          <strong>${gananciasHoy}</strong>
        </div>

        <div className="stat-card">
          <span className="stat-card__icon">👥</span>
          <h3>Clientas atendidas</h3>
          <strong>{citasCompletadasHoy.length}</strong>
        </div>

        <div className="stat-card">
          <span className="stat-card__icon">💅</span>
          <h3>Servicio más solicitado</h3>
          <strong>{servicioTop}</strong>
        </div>
      </div>
    </section>
  );
}