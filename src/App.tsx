import { useEffect, useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import RegistroClienta from './components/RegistroClienta';
import Agenda from './components/Agenda';
import Documentos from './components/Documentos';
import Informes from './components/Informes';
import MensajeEstado from './components/MensajeEstado';
import type { Cita, MensajeUI, PrefillCita, Vista } from './types';

function obtenerHoy() {
  return new Date().toISOString().slice(0, 10);
}

export default function App() {
  const [vista, setVista] = useState<Vista>('registro');
  const [citas, setCitas] = useState<Cita[]>([]);
  const [mensaje, setMensaje] = useState<MensajeUI | null>(null);
  const [prefill, setPrefill] = useState<PrefillCita | null>(null);
  const [fechaAgenda, setFechaAgenda] = useState<string>(obtenerHoy());

  useEffect(() => {
    const guardadas = localStorage.getItem('mich-nails-citas');

    if (guardadas) {
      const citasGuardadas = JSON.parse(guardadas) as Cita[];

      const citasNormalizadas = citasGuardadas.map((cita) => ({
        ...cita,
        estado: cita.estado || 'pendiente'
      }));

      setCitas(citasNormalizadas);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('mich-nails-citas', JSON.stringify(citas));
  }, [citas]);

  useEffect(() => {
    if (!mensaje) return;

    const timeout = setTimeout(() => {
      setMensaje(null);
    }, 3500);

    return () => clearTimeout(timeout);
  }, [mensaje]);

  const citasOrdenadas = useMemo(() => {
    return [...citas].sort((a, b) => {
      const fechaA = new Date(`${a.fecha}T${a.hora}`).getTime();
      const fechaB = new Date(`${b.fecha}T${b.hora}`).getTime();
      return fechaA - fechaB;
    });
  }, [citas]);

  function mostrarMensaje(tipo: 'exito' | 'error', texto: string) {
    setMensaje({ tipo, texto });
  }

  function registrarCita(data: Omit<Cita, 'id' | 'estado'>) {
    const nuevaCita: Cita = {
      ...data,
      id:
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now().toString(),
      estado: 'pendiente'
    };

    setCitas((prev) => [...prev, nuevaCita]);
    setFechaAgenda(nuevaCita.fecha);
    setPrefill(null);
    mostrarMensaje('exito', 'Cita guardada con éxito.');
  }

  function marcarComoAtendida(id: string) {
    setCitas((prev) =>
      prev.map((cita) =>
        cita.id === id ? { ...cita, estado: 'completada' } : cita
      )
    );

    mostrarMensaje('exito', 'Cita marcada como atendida.');
  }

  function irARegistroDesdeAgenda(fecha: string, hora: string) {
    setPrefill({ fecha, hora });
    setVista('registro');
  }

  return (
    <div className="app-shell">
      <Sidebar vistaActual={vista} onCambiarVista={setVista} />

      <main className="main-content">
        {mensaje && <MensajeEstado tipo={mensaje.tipo} texto={mensaje.texto} />}

        {vista === 'registro' && (
          <RegistroClienta
            citas={citasOrdenadas}
            prefill={prefill}
            onGuardar={registrarCita}
          />
        )}

        {vista === 'agenda' && (
          <Agenda
            citas={citasOrdenadas}
            fechaSeleccionada={fechaAgenda}
            onCambiarFecha={setFechaAgenda}
            onAgregar={irARegistroDesdeAgenda}
            onMarcarAtendida={marcarComoAtendida}
          />
        )}

        {vista === 'documentos' && <Documentos citas={citasOrdenadas} />}

        {vista === 'informes' && <Informes citas={citasOrdenadas} />}
      </main>
    </div>
  );
}