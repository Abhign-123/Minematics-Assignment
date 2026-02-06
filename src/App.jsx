import '@xyflow/react/dist/style.css';
import './App.css'
import { Background, Controls, MiniMap, ReactFlow, useEdgesState, useNodesState, } from '@xyflow/react';
import CustomNode from './components/CustomNode';

const nodeTypes = {
  nodeType: CustomNode
}

function App() {

  const nodes = [
    { id: '1', data: { label: 'Slide 1 ', selected: false }, position: { x: 300, y: 500 }, type: 'nodeType'},
    { id: '2', data: { label: 'Slide 2 ', selected: false }, position: { x: 500, y: 300 }, type: 'nodeType'},
    { id: '3', data: { label: 'Slide 3 ', selected: false }, position: { x: 100, y: 100 }, type: 'nodeType'},
  ];

  const edges = [
    { id: 'edge1-2', source: '1', target: '2',  },
    { id: 'edge2-3', source: '2', target: '3',  },
    { id: 'edge1-3', source: '1', target: '3',  },
  ];

  const [node, setNode, onNodesChange] = useNodesState(nodes);
  const [edge, setEdge, onEdgesChange] = useEdgesState(edges);

  const onClick = (e,node) => {
    // console.log('Node clicked:', node.id);

    setNode((prevNode)=>{
      const updateNodes = prevNode.map((iter)=>{
        if(iter.id === node.id){
          return {...iter, data: {...iter.data, selected: true}};
        }
        else{
          return {...iter, data: {...iter.data, selected: false}};
        }
      })
      // console.log(updateNodes);
      return updateNodes;
    })
    
  };



  return (
    <>
      <h1>Dragable Slides Assignment</h1>
      <div className='react-flow-container'>
        <ReactFlow nodes={node}
         edges={edge} 
         onNodesChange={onNodesChange} 
         onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          onNodeClick={onClick}>
          
            <MiniMap />
            <Controls />
            <Background />
        </ReactFlow>
      </div>

    </>
  )
}

export default App
