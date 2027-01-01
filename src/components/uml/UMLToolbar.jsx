// src/components/uml/UMLToolbar.jsx

const CONNECTION_TYPES = [
  { value: 'inheritance', label: 'Inheritance', icon: '△', desc: 'extends' },
  { value: 'implementation', label: 'Implementation', icon: '△╌', desc: 'implements' },
  { value: 'association', label: 'Association', icon: '→', desc: 'uses' },
  { value: 'dependency', label: 'Dependency', icon: '╌→', desc: 'depends on' },
  { value: 'aggregation', label: 'Aggregation', icon: '◇→', desc: 'has a' },
  { value: 'composition', label: 'Composition', icon: '◆→', desc: 'contains' },
]

export default function UMLToolbar({
  tool,
  setTool,
  connectionType,
  setConnectionType,
  connectingFrom,
  onAddNode,
  onDelete,
  hasSelection,
  zoom,
  setZoom,
  onResetView,
}) {
  return (
    <aside className="uml-toolbar">
      <section className="uml-toolbar__section">
        <h3 className="uml-toolbar__heading">Add Element</h3>
        <button
          className="uml-btn uml-btn--class"
          onClick={() => onAddNode('class')}
        >
          <span className="uml-btn__icon">▭</span> Class
        </button>
        <button
          className="uml-btn uml-btn--interface"
          onClick={() => onAddNode('interface')}
        >
          <span className="uml-btn__icon">‹‹I››</span> Interface
        </button>
        <button
          className="uml-btn uml-btn--abstract"
          onClick={() => onAddNode('abstract')}
        >
          <span className="uml-btn__icon">▭̈</span> Abstract
        </button>
        <button
          className="uml-btn uml-btn--enum"
          onClick={() => onAddNode('enum')}
        >
          <span className="uml-btn__icon">≡</span> Enum
        </button>
      </section>

      <section className="uml-toolbar__section">
        <h3 className="uml-toolbar__heading">Tools</h3>
        <button
          className={`uml-btn ${tool === 'select' ? 'uml-btn--active' : ''}`}
          onClick={() => setTool('select')}
          title="Select & drag (V)"
        >
          <span className="uml-btn__icon">↖</span> Select
        </button>
        <button
          className={`uml-btn ${tool === 'pan' ? 'uml-btn--active' : ''}`}
          onClick={() => setTool('pan')}
          title="Pan canvas (H)"
        >
          <span className="uml-btn__icon">✥</span> Pan
        </button>
        <button
          className={`uml-btn ${tool === 'connect' ? 'uml-btn--active' : ''} ${connectingFrom ? 'uml-btn--pulsing' : ''}`}
          onClick={() => setTool(tool === 'connect' ? 'select' : 'connect')}
          title="Draw connection (C)"
        >
          <span className="uml-btn__icon">⤳</span>{' '}
          {connectingFrom ? 'Click target…' : 'Connect'}
        </button>
      </section>

      {tool === 'connect' && (
        <section className="uml-toolbar__section">
          <h3 className="uml-toolbar__heading">Relationship</h3>
          {CONNECTION_TYPES.map((ct) => (
            <button
              key={ct.value}
              className={`uml-btn uml-btn--rel ${connectionType === ct.value ? 'uml-btn--active' : ''}`}
              onClick={() => setConnectionType(ct.value)}
              title={ct.desc}
            >
              <span className="uml-btn__icon uml-btn__icon--mono">
                {ct.icon}
              </span>{' '}
              {ct.label}
            </button>
          ))}
        </section>
      )}

      <section className="uml-toolbar__section">
        <h3 className="uml-toolbar__heading">View</h3>
        <div className="uml-zoom">
          <button
            className="uml-zoom__btn"
            onClick={() =>
              setZoom((z) => Math.max(0.3, +(z - 0.1).toFixed(1)))
            }
          >
            −
          </button>
          <span className="uml-zoom__label">{Math.round(zoom * 100)}%</span>
          <button
            className="uml-zoom__btn"
            onClick={() =>
              setZoom((z) => Math.min(2.5, +(z + 0.1).toFixed(1)))
            }
          >
            +
          </button>
        </div>
        <button className="uml-btn" onClick={onResetView}>
          ⊙ Reset View
        </button>
      </section>

      {hasSelection && (
        <section className="uml-toolbar__section">
          <button className="uml-btn uml-btn--danger" onClick={onDelete}>
            🗑 Delete Selected
          </button>
        </section>
      )}

      <section className="uml-toolbar__section uml-toolbar__legend">
        <h3 className="uml-toolbar__heading">Shortcuts</h3>
        <p>Del — delete selected</p>
        <p>Esc — cancel / deselect</p>
        <p>Middle drag — pan</p>
      </section>
    </aside>
  )
}