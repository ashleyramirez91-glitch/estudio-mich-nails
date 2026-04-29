import type { Cita } from '../types';

interface Props {
  citas: Cita[];
}

export default function Informes({ citas }: Props) {
  const citasCompletadas = citas.filter((cita) => cita.estado === 'completada');

  const totalIngresos = citasCompletadas.reduce((acc, cita) => acc + cita.precio, 0);

  const conteoServicios = citasCompletadas.reduce<Record<string, number>>((acc, cita) => {
    acc[cita.servicio] = (acc[cita.servicio] || 0) + 1;
    return acc;
  }, {});

  const serviciosOrdenados = Object.entries(conteoServicios).sort((a, b) => b[1] - a[1]);

  return (
    <section className="page">
      <div className="section-head">
        <span className="section-tag">Informes</span>
        <h2>Resumen del estudio</h2>
        <p>Consulta los resultados de las citas que ya fueron atendidas.</p>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <span className="stat-card__icon">📅</span>
          <h3>Citas registradas</h3>
          <strong>{citas.length}</strong>
        </div>

        <div className="stat-card">
          <span className="stat-card__icon">👥</span>
          <h3>Clientas atendidas</h3>
          <strong>{citasCompletadas.length}</strong>
        </div>

        <div className="stat-card">
          <span className="stat-card__icon">💵</span>
          <h3>Total ganado</h3>
          <strong>${totalIngresos}</strong>
        </div>
      </div>

      <div className="card">
        <h3 className="sub-title">Servicios más solicitados</h3>

        {serviciosOrdenados.length === 0 ? (
          <p className="muted-text">Todavía no hay citas atendidas para mostrar estadísticas.</p>
        ) : (
          <div className="report-bars">
            {serviciosOrdenados.map(([servicio, cantidad]) => (
              <div className="report-bar" key={servicio}>
                <div className="report-bar__head">
                  <span>{servicio}</span>
                  <strong>{cantidad}</strong>
                </div>

                <div className="report-bar__track">
                  <div
                    className="report-bar__fill"
                    style={{ width: `${(cantidad / serviciosOrdenados[0][1]) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}