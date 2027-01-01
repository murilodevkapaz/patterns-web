// src/components/uml/UMLConnection.jsx

const CONNECTION_STYLES = {
  inheritance: {
    stroke: 'var(--uml-line)',
    strokeDasharray: 'none',
    marker: 'url(#arrow-inheritance)',
    label: 'extends',
  },
  implementation: {
    stroke: 'var(--uml-line)',
    strokeDasharray: '8 4',
    marker: 'url(#arrow-implementation)',
    label: 'implements',
  },
  association: {
    stroke: 'var(--uml-line)',
    strokeDasharray: 'none',
    marker: 'url(#arrow-association)',
    label: 'uses',
  },
  dependency: {
    stroke: 'var(--uml-line)',
    strokeDasharray: '5 3',
    marker: 'url(#arrow-dependency)',
    label: 'depends',
  },
  aggregation: {
    stroke: 'var(--uml-line)',
    strokeDasharray: 'none',
    marker: 'url(#arrow-aggregation)',
    label: 'has',
  },
  composition: {
    stroke: 'var(--uml-line)',
    strokeDasharray: 'none',
    marker: 'url(#arrow-composition)',
    label: 'contains',
  },
}

export default function UMLConnection({ connection, from, to, selected, onClick }) {
  const style = CONNECTION_STYLES[connection.type] || CONNECTION_STYLES.association

  const mx = (from.x + to.x) / 2
  const my = (from.y + to.y) / 2

  // Curved path
  const dx = to.x - from.x
  const dy = to.y - from.y
  const len = Math.sqrt(dx * dx + dy * dy)
  const curve = len * 0.15
  const cx = mx - (dy / len) * curve
  const cy = my + (dx / len) * curve

  const d = `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`

  return (
    <g
      className="uml-connection"
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
    >
      {/* Hit area */}
      <path
        d={d}
        fill="none"
        stroke="transparent"
        strokeWidth="12"
        style={{ cursor: 'pointer' }}
      />

      {/* Line */}
      <path
        d={d}
        fill="none"
        stroke={selected ? 'var(--accent)' : style.stroke}
        strokeWidth={selected ? 2.5 : 1.8}
        strokeDasharray={
          style.strokeDasharray === 'none' ? undefined : style.strokeDasharray
        }
        markerEnd={style.marker}
      />

      {/* Label */}
      <text
        x={cx}
        y={cy - 6}
        textAnchor="middle"
        fontSize="10"
        fill="var(--uml-label)"
        fontStyle="italic"
        pointerEvents="none"
      >
        {style.label}
      </text>

      {/* Selected highlight */}
      {selected && (
        <path
          d={d}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="5"
          strokeOpacity="0.2"
          pointerEvents="none"
        />
      )}
    </g>
  )
}