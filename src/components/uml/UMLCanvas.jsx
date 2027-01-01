// src/components/uml/UMLCanvas.jsx
import { useRef, useState, useEffect, useCallback } from 'react'
import UMLNode from './UMLNode.jsx'
import UMLConnection from './UMLConnection.jsx'

export default function UMLCanvas({ nodes, connections, selectedId, connectingFrom, tool, zoom, pan, setPan, onNodeClick, onNodeMove, onCanvasClick, onConnectionClick, }) {
    const svgRef = useRef(null)
    const isPanning = useRef(false)
    const panStart = useRef({ x: 0, y: 0 })
    const [mousePos, setMousePos] = useState(null)

    // Pan logic
    const handleMouseDown = useCallback(
        (e) => {
            if (tool === 'pan' || e.button === 1) {
                isPanning.current = true
                panStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }
                e.preventDefault()
            }
        },
        [tool, pan]
    )

    const handleMouseMove = useCallback(
        (e) => {
            if (isPanning.current) {
                setPan({ x: e.clientX - panStart.current.x, y: e.clientY - panStart.current.y })
            }
            if (connectingFrom) {
                const svg = svgRef.current
                const rect = svg.getBoundingClientRect()
                setMousePos({
                    x: (e.clientX - rect.left - pan.x) / zoom,
                    y: (e.clientY - rect.top - pan.y) / zoom,
                })
            } else {
                setMousePos(null)
            }
        },
        [connectingFrom, pan, zoom, setPan]
    )

    const handleMouseUp = useCallback(() => {
        isPanning.current = false
    }, [])

    const handleWheel = useCallback(
        (e) => {
            e.preventDefault()
            // zoom toward cursor
        },
        []
    )

    useEffect(() => {
        const svg = svgRef.current
        svg.addEventListener('wheel', handleWheel, { passive: false })
        return () => svg.removeEventListener('wheel', handleWheel)
    }, [handleWheel])

    // Find anchor point on node edge
    const getNodeAnchor = useCallback(
        (nodeId, targetX, targetY) => {
            const node = nodes.find((n) => n.id === nodeId)
            if (!node) return { x: 0, y: 0 }
            const w = 180
            const headerH = node.type === 'interface' || node.type === 'abstract' ? 56 : 44
            const rowH = 22
            const h = headerH + (node.fields.length + node.methods.length) * rowH + (node.fields.length > 0 && node.methods.length > 0 ? 1 : 0) * 1 + 16

            const cx = node.x + w / 2
            const cy = node.y + h / 2

            const dx = targetX - cx
            const dy = targetY - cy

            if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) return { x: cx, y: node.y }

            const scaleX = Math.abs((w / 2) / dx)
            const scaleY = Math.abs((h / 2) / dy)
            const scale = Math.min(scaleX, scaleY)

            return { x: cx + dx * scale, y: cy + dy * scale }
        },
        [nodes]
    )

    const getNodeCenter = useCallback(
        (nodeId) => {
            const node = nodes.find((n) => n.id === nodeId)
            if (!node) return { x: 0, y: 0 }
            const w = 180
            const headerH = node.type === 'interface' || node.type === 'abstract' ? 56 : 44
            const rowH = 22
            const h = headerH + (node.fields.length + node.methods.length) * rowH + 16
            return { x: node.x + w / 2, y: node.y + h / 2 }
        },
        [nodes]
    )

    const connectingFromNode = connectingFrom ? nodes.find((n) => n.id === connectingFrom) : null
    const connectingFromCenter = connectingFrom ? getNodeCenter(connectingFrom) : null

    return (
        <svg
            ref={svgRef}
            className={`uml-canvas ${tool === 'pan' ? 'uml-canvas--pan' : ''} ${connectingFrom ? 'uml-canvas--connecting' : ''}`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onClick={(e) => {
                if (e.target === svgRef.current || e.target.classList.contains('uml-canvas-bg')) {
                    onCanvasClick()
                }
            }}
        >
            {/* Background grid */}
            <defs>
                <pattern
                    id="grid"
                    width={20 * zoom}
                    height={20 * zoom}
                    patternUnits="userSpaceOnUse"
                    x={pan.x % (20 * zoom)}
                    y={pan.y % (20 * zoom)}
                >
                    <path
                        d={`M ${20 * zoom} 0 L 0 0 0 ${20 * zoom}`}
                        fill="none"
                        stroke="var(--uml-grid)"
                        strokeWidth="0.5"
                    />
                </pattern>
                <pattern
                    id="grid-major"
                    width={100 * zoom}
                    height={100 * zoom}
                    patternUnits="userSpaceOnUse"
                    x={pan.x % (100 * zoom)}
                    y={pan.y % (100 * zoom)}
                >
                    <rect width={100 * zoom} height={100 * zoom} fill="url(#grid)" />
                    <path
                        d={`M ${100 * zoom} 0 L 0 0 0 ${100 * zoom}`}
                        fill="none"
                        stroke="var(--uml-grid-major)"
                        strokeWidth="1"
                    />
                </pattern>

                {/* Arrow markers */}
                <marker id="arrow-inheritance" markerWidth="12" markerHeight="12" refX="10" refY="5" orient="auto">
                    <polygon points="0 0, 10 5, 0 10" fill="none" stroke="var(--uml-line)" strokeWidth="1.5" />
                </marker>
                <marker id="arrow-implementation" markerWidth="12" markerHeight="12" refX="10" refY="5" orient="auto">
                    <polygon points="0 0, 10 5, 0 10" fill="none" stroke="var(--uml-line)" strokeWidth="1.5" />
                </marker>
                <marker id="arrow-association" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
                    <path d="M 0 0 L 9 5 L 0 10" fill="none" stroke="var(--uml-line)" strokeWidth="1.5" />
                </marker>
                <marker id="arrow-dependency" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
                    <path d="M 0 0 L 9 5 L 0 10" fill="none" stroke="var(--uml-line)" strokeWidth="1.5" />
                </marker>
                <marker id="arrow-aggregation" markerWidth="14" markerHeight="10" refX="13" refY="5" orient="auto">
                    <polygon points="0 5, 6 0, 12 5, 6 10" fill="white" stroke="var(--uml-line)" strokeWidth="1.5" />
                </marker>
                <marker id="arrow-composition" markerWidth="14" markerHeight="10" refX="13" refY="5" orient="auto">
                    <polygon points="0 5, 6 0, 12 5, 6 10" fill="var(--uml-line)" stroke="var(--uml-line)" strokeWidth="1.5" />
                </marker>
            </defs>

            <rect className="uml-canvas-bg" width="100%" height="100%" fill="url(#grid-major)" />

            <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
                {/* Connections */}
                {connections.map((conn) => {
                    const fromCenter = getNodeCenter(conn.from)
                    const toCenter = getNodeCenter(conn.to)
                    const fromAnchor = getNodeAnchor(conn.from, toCenter.x, toCenter.y)
                    const toAnchor = getNodeAnchor(conn.to, fromCenter.x, fromCenter.y)

                    return (
                        <UMLConnection
                            key={conn.id}
                            connection={conn}
                            from={fromAnchor}
                            to={toAnchor}
                            selected={selectedId === conn.id}
                            onClick={() => onConnectionClick(conn.id)}
                        />
                    )
                })}

                {/* Live connection preview */}
                {connectingFrom && mousePos && connectingFromCenter && (
                    <line
                        x1={connectingFromCenter.x}
                        y1={connectingFromCenter.y}
                        x2={mousePos.x}
                        y2={mousePos.y}
                        stroke="var(--accent)"
                        strokeWidth="2"
                        strokeDasharray="6 3"
                        pointerEvents="none"
                    />
                )}

                {/* Nodes */}
                {nodes.map((node) => (
                    <UMLNode
                        key={node.id}
                        node={node}
                        selected={selectedId === node.id}
                        isConnectingFrom={connectingFrom === node.id}
                        isConnectTarget={!!connectingFrom && connectingFrom !== node.id}
                        svgRef={svgRef}
                        pan={pan}
                        zoom={zoom}
                        tool={tool}
                        onClick={() => onNodeClick(node.id)}
                        onMove={(dx, dy) => onNodeMove(node.id, { x: node.x + dx, y: node.y + dy })}
                    />
                ))}
            </g>
        </svg>
    )
}