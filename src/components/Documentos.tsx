import { useEffect, useMemo, useState } from 'react';
import type { Cita } from '../types';
import { descargarFichaPDF, descargarTicketPDF } from '../utils/pdfGenerator';

interface Props {
  citas: Cita[];
}

function formatearFecha(fecha: string) {
  if (!fecha) return 'Sin fecha';

  const [anio, mes, dia] = fecha.split('-');
  return `${dia}/${mes}/${anio}`;
}

function formatearHora(hora: string) {
  const mapa: Record<string, string> = {
    '11:00': '11:00 AM',
    '12:00': '12:00 PM',
    '13:00': '01:00 PM',
    '14:00': '02:00 PM',
    '15:00': '03:00 PM',
    '16:00': '04:00 PM',
    '17:00': '05:00 PM',
    '18:00': '06:00 PM',
    '19:00': '07:00 PM',
    '20:00': '08:00 PM',
    '21:00': '09:00 PM'
  };

  return mapa[hora] || hora;
}

export default function Documentos({ citas }: Props) {
  const citasOrdenadas = useMemo(() => {
    return [...citas].sort((a, b) => {
      const fechaA = new Date(`${a.fecha}T${a.hora}`).getTime();
      const fechaB = new Date(`${b.fecha}T${b.hora}`).getTime();
      return fechaB - fechaA;
    });
  }, [citas]);

  const [citaId, setCitaId] = useState('');

  useEffect(() => {
    if (citasOrdenadas.length > 0 && !citaId) {
      setCitaId(citasOrdenadas[0].id);
    }
  }, [citasOrdenadas, citaId]);

  const citaSeleccionada =
    citasOrdenadas.find((cita) => cita.id === citaId) || citasOrdenadas[0] || null;

  return (
    <section className="page">
      <div className="section-head">
        <span className="section-tag">Documentos</span>
        <h2>Documentos del estudio</h2>
        <p>Genera la ficha de la clienta y el ticket del servicio.</p>
      </div>

      {!citasOrdenadas.length ? (
        <div className="empty-state">
          <p>No hay citas registradas todavía para generar documentos.</p>
        </div>
      ) : (
        <>
          <div className="card">
            <div className="field">
              <label>Selecciona una clienta</label>
              <select value={citaId} onChange={(e) => setCitaId(e.target.value)}>
                {citasOrdenadas.map((cita) => (
                  <option key={cita.id} value={cita.id}>
                    {cita.nombre} - {formatearFecha(cita.fecha)} - {formatearHora(cita.hora)} - {cita.estado}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {citaSeleccionada && (
            <div className="documents-grid">
              <div className="document-card">
                <div className="document-card__header">
                  <h3>Ficha de clienta</h3>

                  <button
                    className="btn btn--primary"
                    type="button"
                    onClick={() => descargarFichaPDF(citaSeleccionada)}
                  >
                    Descargar PDF
                  </button>
                </div>

                <div className="preview-sheet">
                  <img
                    src="/logo-mich-nails.png"
                    alt="Logo Mich Nails"
                    className="preview-sheet__logo"
                  />

                  <h4>Ficha de clienta</h4>

                  <div className="preview-sheet__rows">
                    <p><strong>Nombre:</strong> <span>{citaSeleccionada.nombre}</span></p>
                    <p><strong>Edad:</strong> <span>{citaSeleccionada.edad}</span></p>
                    <p><strong>Teléfono:</strong> <span>{citaSeleccionada.telefono}</span></p>
                    <p><strong>Correo:</strong> <span>{citaSeleccionada.correo}</span></p>
                    <p><strong>Servicio:</strong> <span>{citaSeleccionada.servicio}</span></p>
                    <p><strong>Diseño:</strong> <span>{citaSeleccionada.diseno}</span></p>
                    <p><strong>Fecha:</strong> <span>{formatearFecha(citaSeleccionada.fecha)}</span></p>
                    <p><strong>Hora:</strong> <span>{formatearHora(citaSeleccionada.hora)}</span></p>
                    <p><strong>Precio:</strong> <span>${citaSeleccionada.precio}</span></p>
                    <p><strong>Estado:</strong> <span>{citaSeleccionada.estado}</span></p>
                    <p>
                      <strong>Observaciones:</strong>
                      <span>{citaSeleccionada.observaciones || 'Sin observaciones'}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="document-card">
                <div className="document-card__header">
                  <h3>Ticket / recibo</h3>

                  <button
                    className="btn btn--primary"
                    type="button"
                    onClick={() => descargarTicketPDF(citaSeleccionada)}
                  >
                    Descargar PDF
                  </button>
                </div>

                <div className="receipt-preview">
                  <img
                    src="/logo-mich-nails.png"
                    alt="Logo Mich Nails"
                    className="receipt-preview__logo"
                  />

                  <h4>Mich Nails</h4>
                  <p>Estudio de uñas</p>

                  <div className="receipt-preview__line" />

                  <div className="receipt-preview__body">
                    <div><span>Cliente</span><strong>{citaSeleccionada.nombre}</strong></div>
                    <div><span>Servicio</span><strong>{citaSeleccionada.servicio}</strong></div>
                    <div><span>Diseño</span><strong>{citaSeleccionada.diseno}</strong></div>
                    <div><span>Fecha</span><strong>{formatearFecha(citaSeleccionada.fecha)}</strong></div>
                    <div><span>Hora</span><strong>{formatearHora(citaSeleccionada.hora)}</strong></div>
                    <div><span>Estado</span><strong>{citaSeleccionada.estado}</strong></div>
                  </div>

                  <div className="receipt-preview__line" />

                  <div className="receipt-preview__total">
                    <span>Total</span>
                    <strong>${citaSeleccionada.precio}</strong>
                  </div>

                  <div className="receipt-preview__line" />
                  <small>Gracias por tu visita ✨</small>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}