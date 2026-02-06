import React from 'react'
import { Handle, Position } from '@xyflow/react';
import '../Styles/CustomNode.css'

const CustomNode = ({data}) => {
  return (
    <div className={`info-container ${data.selected ? 'selected' : ''}`}>
        <h3>Custom {data.label}</h3>
        <p>This is a dragable node.</p>
        <Handle type="source" position={Position.Top} />
        <Handle type="target" position={Position.Bottom} />

    </div>
  )
}

export default CustomNode
