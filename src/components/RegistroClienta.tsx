import { useEffect, useMemo, useState } from 'react';
import type { Cita, PrefillCita } from '../types';
import { HORARIOS_VALIDOS, validarCita, type ErroresCita } from '../utils/validaciones';

interface Props {
  citas: Cita[];
  prefill: PrefillCita | null;
  onGuardar: (cita: Omit<Cita, 'id' | 'estado'>) => void;
}

const preciosPorServicio: Record<string, number> = {
  Gelish: 200,
  'Uñas acrílicas': 350,
  'Gel semipermanente': 250,
  'Baño de acrílico': 300,
  'Retiro y aplicación': 400
};

const recomendaciones: Record<string, string> = {
  Gelish: 'Recomendación: un diseño minimalista o baby boomer luce muy bien con gelish.',
  'Uñas acrílicas': 'Recomendación: el diseño floral combina muy bien con uñas acrílicas.',
  'Gel semipermanente': 'Recomendación: el acabado nude con glitter queda excelente en gel semipermanente.',
  'Baño de acrílico': 'Recomendación: puedes combinarlo con detalles cromados para un look elegante.',
  'Retiro y aplicación': 'Recomendación: agenda un diseño sencillo para aprovechar mejor el tiempo de la cita.'
};

function obtenerHoy() {
  return new Date().toISOString().slice(0, 10);
}

const formularioInicial: Omit<Cita, 'id' | 'estado'> = {
  nombre: '',
  edad: '',
  telefono: '',
  correo: '',
  servicio: '',
  diseno: '',
  fecha: obtenerHoy(),
  hora: '',
  precio: 0,
  observaciones: ''
};

export default function RegistroClienta({ citas, prefill, onGuardar }: Props) {
  const [form, setForm] = useState<Omit<Cita, 'id' | 'estado'>>(formularioInicial);
  const [errores, setErrores] = useState<ErroresCita>({});

  useEffect(() => {
    if (prefill) {
      setForm((prev) => ({
        ...prev,
        fecha: prefill.fecha,
        hora: prefill.hora
      }));
    }
  }, [prefill]);

  const recomendacion = useMemo(() => {
    return recomendaciones[form.servicio] || '';
  }, [form.servicio]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;

    if (name === 'servicio') {
      setForm((prev) => ({
        ...prev,
        servicio: value,
        precio: preciosPorServicio[value] || 0
      }));

      setErrores((prev) => ({
        ...prev,
        servicio: '',
        precio: ''
      }));

      return;
    }

    if (name === 'precio') {
      setForm((prev) => ({
        ...prev,
        precio: Number(value)
      }));

      setErrores((prev) => ({
        ...prev,
        precio: ''
      }));

      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrores((prev) => ({
      ...prev,
      [name]: ''
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const nuevosErrores = validarCita(form, citas);
    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length > 0) return;

    onGuardar(form);

    setForm({
      ...formularioInicial,
      fecha: obtenerHoy()
    });

    setErrores({});
  }

  return (
    <section className="page">
      <div className="hero hero--compact">
        <h1>Sistema de gestión para uñas</h1>
      </div>

      <div className="section-head">
        <span className="section-tag">Registro</span>
        <h2>Nueva clienta</h2>
        <p>Captura los datos de la cita y del servicio de uñas.</p>
      </div>

      <div className="card">
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="field">
            <label>Nombre completo</label>
            <input
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              placeholder="Ej. Ashley Michel Ramírez"
            />
            {errores.nombre && <small className="error-text">{errores.nombre}</small>}
          </div>

          <div className="field">
            <label>Edad</label>
            <input
              name="edad"
              value={form.edad}
              onChange={handleChange}
              placeholder="Ej. 21"
            />
            {errores.edad && <small className="error-text">{errores.edad}</small>}
          </div>

          <div className="field">
            <label>Teléfono</label>
            <input
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              placeholder="10 dígitos"
            />
            {errores.telefono && <small className="error-text">{errores.telefono}</small>}
          </div>

          <div className="field">
            <label>Correo</label>
            <input
              name="correo"
              value={form.correo}
              onChange={handleChange}
              placeholder="correo@ejemplo.com"
            />
            {errores.correo && <small className="error-text">{errores.correo}</small>}
          </div>

          <div className="field">
            <label>Servicio</label>
            <select name="servicio" value={form.servicio} onChange={handleChange}>
              <option value="">Selecciona una opción</option>
              <option value="Gelish">Gelish</option>
              <option value="Uñas acrílicas">Uñas acrílicas</option>
              <option value="Gel semipermanente">Gel semipermanente</option>
              <option value="Baño de acrílico">Baño de acrílico</option>
              <option value="Retiro y aplicación">Retiro y aplicación</option>
            </select>
            {errores.servicio && <small className="error-text">{errores.servicio}</small>}
          </div>

          <div className="field">
            <label>Diseño</label>
            <input
              name="diseno"
              value={form.diseno}
              onChange={handleChange}
              placeholder="Ej. Floral, baby boomer, francés"
            />
            {errores.diseno && <small className="error-text">{errores.diseno}</small>}
          </div>

          <div className="field">
            <label>Fecha</label>
            <input type="date" name="fecha" value={form.fecha} onChange={handleChange} />
            {errores.fecha && <small className="error-text">{errores.fecha}</small>}
          </div>

          <div className="field">
            <label>Hora</label>
            <small className="field-help">Horario disponible: 11:00 AM a 09:00 PM</small>

            <select name="hora" value={form.hora} onChange={handleChange}>
              <option value="">Selecciona una hora</option>

              {HORARIOS_VALIDOS.map(({ value, label }) => {
                const ocupada = citas.some(
                  (cita) => cita.fecha === form.fecha && cita.hora === value
                );

                return (
                  <option key={value} value={value} disabled={ocupada}>
                    {label}{ocupada ? ' - Ocupado' : ''}
                  </option>
                );
              })}
            </select>

            {errores.hora && <small className="error-text">{errores.hora}</small>}
          </div>

          <div className="field">
            <label>Precio</label>
            <input
              type="number"
              name="precio"
              value={form.precio || ''}
              onChange={handleChange}
              placeholder="Ej. 250"
            />
            {errores.precio && <small className="error-text">{errores.precio}</small>}
          </div>

          <div className="field field--full">
            <label>Observaciones</label>
            <textarea
              name="observaciones"
              value={form.observaciones}
              onChange={handleChange}
              placeholder="Detalles importantes de la cita"
              rows={4}
            />
          </div>

          {recomendacion && (
            <div className="suggestion-card field--full">
              <strong>💡 Recomendación para ti</strong>
              <p>{recomendacion}</p>
            </div>
          )}

          <div className="form-actions field--full">
            <button className="btn btn--primary" type="submit">
              Guardar cita
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}