import type { Cita } from '../types';

export const HORARIOS_VALIDOS = [
  { value: '11:00', label: '11:00 AM' },
  { value: '12:00', label: '12:00 PM' },
  { value: '13:00', label: '01:00 PM' },
  { value: '14:00', label: '02:00 PM' },
  { value: '15:00', label: '03:00 PM' },
  { value: '16:00', label: '04:00 PM' },
  { value: '17:00', label: '05:00 PM' },
  { value: '18:00', label: '06:00 PM' },
  { value: '19:00', label: '07:00 PM' },
  { value: '20:00', label: '08:00 PM' },
  { value: '21:00', label: '09:00 PM' }
];

export type ErroresCita = Partial<
  Record<
    'nombre' | 'edad' | 'telefono' | 'correo' | 'servicio' | 'diseno' | 'fecha' | 'hora' | 'precio',
    string
  >
>;

export function validarCita(data: Omit<Cita, 'id' | 'estado'>, citas: Cita[]): ErroresCita {
  const errores: ErroresCita = {};

  if (!data.nombre.trim()) {
    errores.nombre = 'El nombre es obligatorio.';
  }

  if (!data.edad.trim()) {
    errores.edad = 'La edad es obligatoria.';
  } else if (Number(data.edad) <= 0 || Number(data.edad) > 100) {
    errores.edad = 'Ingresa una edad válida.';
  }

  if (!data.telefono.trim()) {
    errores.telefono = 'El teléfono es obligatorio.';
  } else if (!/^\d{10}$/.test(data.telefono.trim())) {
    errores.telefono = 'El teléfono debe tener 10 dígitos.';
  }

  if (!data.correo.trim()) {
    errores.correo = 'El correo es obligatorio.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.correo.trim())) {
    errores.correo = 'Ingresa un correo válido.';
  }

  if (!data.servicio.trim()) {
    errores.servicio = 'Selecciona un servicio.';
  }

  if (!data.diseno.trim()) {
    errores.diseno = 'El diseño es obligatorio.';
  }

  if (!data.fecha.trim()) {
    errores.fecha = 'La fecha es obligatoria.';
  }

  const valoresHorario = HORARIOS_VALIDOS.map((horario) => horario.value);

  if (!data.hora.trim()) {
    errores.hora = 'Selecciona una hora.';
  } else if (!valoresHorario.includes(data.hora)) {
    errores.hora = 'La hora debe estar dentro del horario de atención: 11:00 AM a 09:00 PM.';
  }

  if (!data.precio || data.precio <= 0) {
    errores.precio = 'El precio debe ser mayor a 0.';
  }

  const ocupada = citas.some(
    (cita) => cita.fecha === data.fecha && cita.hora === data.hora
  );

  if (ocupada) {
    errores.hora = 'Ese horario ya está ocupado, por favor elige otro.';
  }

  return errores;
}