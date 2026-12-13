import { useEffect, useRef } from 'react';
import Icon from './Icon';

export default function DomainPanel({ domain, onClose }) {
  const panel = useRef(null);

  useEffect(() => {
    if (domain) panel.current.showModal();
  }, [domain]);

  function dismissOutside(event) {
    if (event.target !== panel.current) return;
    const bounds = panel.current.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      panel.current.close();
    }
  }

  return (
    <dialog ref={panel} className="domain-panel" aria-label={domain && domain.name + ' details'}
      onClick={dismissOutside} onClose={onClose}>
      {domain && (
        <>
          <button type="button" className="close" onClick={() => panel.current.close()}>
            Close <Icon name="x" size={18} />
          </button>
          <div className="pico" style={{ background: domain.color + '22', border: '1px solid ' + domain.color + '55', color: domain.color }}>
            <Icon name={domain.icon} size={28} />
          </div>
          <h3>{domain.name}</h3>
          <p>{domain.description}</p>
          <div className="label" style={{ marginBottom: 10 }}>// tech stack</div>
          <div className="chips">
            {domain.tech.map(t => (
              <span key={t} className="chip" style={{ color: domain.color, borderColor: domain.color + '55' }}>{t}</span>
            ))}
          </div>
          <span className="roles-badge" style={{ color: domain.color }}>
            <Icon name="rocket" size={16} /> {domain.openRoles} roles open
          </span>
        </>
      )}
    </dialog>
  );
}
