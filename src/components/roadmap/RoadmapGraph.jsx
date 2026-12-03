import { useMemo } from "react";

import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  MarkerType,
  BackgroundVariant,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";
import ModuleNode from "./ModuleNode";

const nodeTypes = {
  module: ModuleNode,
};

export default function RoadmapGraph({
  modules,
  selectedModule,
  onSelectModule,
  moduleProgress = [],
  canTrackProgress = false,
}) {
  const nodes = useMemo(() => {
    return modules.map((module, index) => ({
      id: String(index),
      type: "module",

      position: {
        x: index % 2 === 0 ? 0 : 100,
        y: index * 280,
      },

      selected: selectedModule === index,
      draggable: false,

data: {
  index,
  name: module.name,
  duration: module.duration,
  topicCount: module.topics?.length || 0,

  progress: moduleProgress[index]?.percentage || 0,

  completedTopics:
    moduleProgress[index]?.completed || 0,

  canTrackProgress,
},
    }));
}, [
  modules,
  selectedModule,
  moduleProgress,
  canTrackProgress,
]);

  const edges = useMemo(() => {
    const connections = [];

    for (let i = 0; i < modules.length - 1; i++) {
      connections.push({
        id: `edge-${i}-${i + 1}`,
        source: String(i),
        target: String(i + 1),
        type: "smoothstep",
        animated: true,

        style: {
          stroke: "#8b5cf6",
          strokeWidth: 2,
        },

        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: "#a78bfa",
        },
      });
    }

    return connections;
  }, [modules]);

  return (
    <div className="h-[520px] w-full overflow-hidden rounded-2xl border border-zinc-800 bg-[#0b0b0e] md:h-[680px]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        colorMode="dark"
        fitView
        fitViewOptions={{
          padding: 0.25,
          maxZoom: 1,
        }}
        minZoom={0.15}
        maxZoom={1.8}
        nodesDraggable={false}
        nodesConnectable={false}
        onNodeClick={(_, node) => {
          onSelectModule(Number(node.id));
        }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={22}
          size={1}
          color="#303036"
        />

        <Controls showInteractive={false} />

        <MiniMap
          nodeColor={(node) =>
            node.selected ? "#a78bfa" : "#3f3f46"
          }
          maskColor="rgba(0,0,0,0.65)"
          pannable
          zoomable
          style={{
            background: "#141416",
            border: "1px solid #27272a",
            borderRadius: 10,
          }}
        />
      </ReactFlow>
    </div>
  );
}