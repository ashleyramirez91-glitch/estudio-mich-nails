import type { Vista } from '../types';

interface Props {
  vistaActual: Vista;
  onCambiarVista: (vista: Vista) => void;
}

const items: { key: Vista; label: string; icon: string }[] = [
  { key: 'registro', label: 'Nueva clienta', icon: '👩‍🦰' },
  { key: 'agenda', label: 'Agenda', icon: '📅' },
  { key: 'documentos', label: 'Documentos', icon: '📄' },
  { key: 'informes', label: 'Informes', icon: '📊' }
];

export default function Sidebar({ vistaActual, onCambiarVista }: Props) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <img
          src="/logo-mich-nails.png"
          alt="Logo Mich Nails"
          className="sidebar__logo-full"
        />
      </div>

      <nav className="sidebar__nav">
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`sidebar__item ${vistaActual === item.key ? 'sidebar__item--active' : ''}`}
            onClick={() => onCambiarVista(item.key)}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}