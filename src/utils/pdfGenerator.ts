import jsPDF from 'jspdf';
import type { Cita } from '../types';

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

function cargarImagenComoBase64(src: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext('2d');

      if (!ctx) {
        reject(new Error('No se pudo procesar la imagen.'));
        return;
      }

      ctx.drawImage(img, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };

    img.onerror = () => reject(new Error('No se pudo cargar el logo.'));
    img.src = src;
  });
}

export async function descargarFichaPDF(cita: Cita) {
  const doc = new jsPDF();

  try {
    const logo = await cargarImagenComoBase64('/logo-mich-nails.png');
    doc.addImage(logo, 'PNG', 14, 10, 58, 22);
  } catch {
    
  }

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(120, 75, 120);
  doc.setFontSize(18);
  doc.text('Ficha de clienta', 105, 25, { align: 'center' });

  doc.setDrawColor(220, 190, 220);
  doc.roundedRect(14, 42, 182, 112, 4, 4);

  const items = [
    ['Nombre', cita.nombre],
    ['Edad', cita.edad],
    ['Teléfono', cita.telefono],
    ['Correo', cita.correo],
    ['Servicio', cita.servicio],
    ['Diseño', cita.diseno],
    ['Fecha', formatearFecha(cita.fecha)],
    ['Hora', formatearHora(cita.hora)],
    ['Precio', `$${cita.precio}`],
    ['Estado', cita.estado],
    ['Observaciones', cita.observaciones || 'Sin observaciones']
  ];

  let y = 52;

  items.forEach(([label, value]) => {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(60, 40, 60);
    doc.text(`${label}:`, 20, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(80, 70, 80);
    doc.text(String(value), 68, y);

    y += 9;
  });

  doc.save(`ficha_${cita.nombre.replace(/\s+/g, '_')}.pdf`);
}

export async function descargarTicketPDF(cita: Cita) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: [80, 175]
  });

  try {
    const logo = await cargarImagenComoBase64('/logo-mich-nails.png');
    doc.addImage(logo, 'PNG', 15, 8, 50, 20);
  } catch {
    
  }

  doc.setFillColor(245, 245, 245);
  doc.roundedRect(5, 32, 70, 130, 3, 3, 'F');

  doc.setFont('courier', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(60, 60, 60);
  doc.text('MICH NAILS', 40, 42, { align: 'center' });

  doc.setFontSize(9);
  doc.text('ESTUDIO DE UÑAS', 40, 48, { align: 'center' });
  doc.text('----------------------------', 40, 54, { align: 'center' });

  let y = 63;

  const lineas = [
    `Cliente: ${cita.nombre}`,
    `Servicio: ${cita.servicio}`,
    `Diseño: ${cita.diseno}`,
    `Fecha: ${formatearFecha(cita.fecha)}`,
    `Hora: ${formatearHora(cita.hora)}`,
    `Estado: ${cita.estado}`,
    '----------------------------',
    `Total: $${cita.precio}`,
    '----------------------------',
    'Gracias por tu visita'
  ];

  lineas.forEach((linea) => {
    doc.text(linea, 10, y);
    y += 9;
  });

  doc.save(`ticket_${cita.nombre.replace(/\s+/g, '_')}.pdf`);
}