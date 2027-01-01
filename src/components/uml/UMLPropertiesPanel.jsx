// src/components/uml/UMLPropertiesPanel.jsx
import { useState, useEffect } from 'react'

const CONNECTION_LABELS = {
  inheritance: 'Inheritance (extends)',
  implementation: 'Implementation (implements)',
  association: 'Association',
  dependency: 'Dependency',
  aggregation: 'Aggregation',
  composition: 'Composition',
}

export default function UMLPropertiesPanel({ node, connection, onUpdateNode, onDelete }) {
  const [nameVal, setNameVal] = useState('')
  const [fieldsVal, setFieldsVal] = useState('')
  const [methodsVal, setMethodsVal] = useState('')

  useEffect(() => {
    if (node) {
      setNameVal(node.name)
      setFieldsVal(node.fields.join('\n'))
      setMethodsVal(node.methods.join('\n'))
    }
  }, [node?.id])

  const commit = () => {
    if (!node) return
    onUpdateNode(node.id, {
      name: nameVal.trim() || node.name,
      fields: fieldsVal.split('\n').map((s) => s.trim()).filter(Boolean),
      methods: methodsVal.split('\n').map((s) => s.trim()).filter(Boolean),
    })
  }

  if (!node && !connection) {
    return (
      <aside className="uml-props uml-props--empty"> <p className="uml-props__hint">Select a node or connection to edit its properties.</p> <div className="uml-props__tips"> <h4>Quick tips</h4> <ul> <li>Drag nodes to reposition</li> <li>Use <strong>Connect</strong> tool to draw relationships</li> <li>Click a connection line to select it</li> <li>Edit names, fields, and methods here</li> </ul> </div> </aside>
    )
  }

  if (connection) {
    return (
      <aside className="uml-props"> <h2 className="uml-props__title">Connection</h2> <div className="uml-props__field"> <label className="uml-props__label">Type</label> <p className="uml-props__value">{CONNECTION_LABELS[connection.type] || connection.type}</p> </div> <div className="uml-props__field"> <label className="uml-props__label">From → To</label> <p className="uml-props__value">{connection.from} → {connection.to}</p> </div> <button className="uml-btn uml-btn--danger" onClick={onDelete}>🗑 Delete Connection</button> </aside>
    )
  }

  return (
    <aside className="uml-props">
      <h2 className="uml-props__title">
        <span className={`uml-props__badge uml-props__badge--${node.type}`}>
          {node.type}
        </span>{' '}
        Properties
      </h2>

      <div className="uml-props__field">
        <label className="uml-props__label" htmlFor="prop-name">
          Name
        </label>
        <input
          id="prop-name"
          className="uml-props__input"
          value={nameVal}
          onChange={(e) => setNameVal(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => e.key === 'Enter' && commit()}
        />
      </div>

      {node.type !== 'interface' && (
        <div className="uml-props__field">
          <label className="uml-props__label" htmlFor="prop-fields">
            Fields{' '}
            <span className="uml-props__hint-inline">(one per line)</span>
          </label>
          <textarea
            id="prop-fields"
            className="uml-props__textarea"
            value={fieldsVal}
            onChange={(e) => setFieldsVal(e.target.value)}
            onBlur={commit}
            rows={4}
            placeholder="- field: Type"
          />
        </div>
      )}

      <div className="uml-props__field">
        <label className="uml-props__label" htmlFor="prop-methods">
          Methods{' '}
          <span className="uml-props__hint-inline">(one per line)</span>
        </label>
        <textarea
          id="prop-methods"
          className="uml-props__textarea"
          value={methodsVal}
          onChange={(e) => setMethodsVal(e.target.value)}
          onBlur={commit}
          rows={5}
          placeholder="+ method(): ReturnType"
        />
      </div>

      <button className="uml-btn uml-btn--primary" onClick={commit}>
        ✓ Apply Changes
      </button>
      <button
        className="uml-btn uml-btn--danger"
        onClick={onDelete}
        style={{ marginTop: '8px' }}
      >
        🗑 Delete Node
      </button>
    </aside>
  )
}