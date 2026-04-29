export type Vista = 'registro' | 'agenda' | 'documentos' | 'informes';

export type EstadoCita = 'pendiente' | 'completada';

export interface Cita {
  id: string;
  nombre: string;
  edad: string;
  telefono: string;
  correo: string;
  servicio: string;
  diseno: string;
  fecha: string;
  hora: string;
  precio: number;
  observaciones: string;
  estado: EstadoCita;
}

export interface MensajeUI {
  tipo: 'exito' | 'error';
  texto: string;
}

export interface PrefillCita {
  fecha: string;
  hora: string;
}