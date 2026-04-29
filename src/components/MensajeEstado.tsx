import type { MensajeUI } from '../types';

interface Props extends MensajeUI {}

export default function MensajeEstado({ tipo, texto }: Props) {
  return (
    <div className={`toast toast--${tipo}`}>
      <span>{tipo === 'exito' ? '✅' : '⚠️'}</span>
      <span>{texto}</span>
    </div>
  );
}