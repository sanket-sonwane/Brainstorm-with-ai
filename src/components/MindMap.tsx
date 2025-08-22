
import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Map, Plus, Trash2, Edit2, Link, Zap, Brain } from 'lucide-react';
import { toast } from "sonner";

interface MindMapNode {
  id: string;
  text: string;
  x: number;
  y: number;
  level: number;
  parentId?: string;
  color: string;
}

interface Connection {
  from: string;
  to: string;
}

const MindMap = () => {
  const [nodes, setNodes] = useState<MindMapNode[]>([
    {
      id: 'root',
      text: 'Main Idea',
      x: 400,
      y: 300,
      level: 0,
      color: 'bg-purple-500'
    }
  ]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [newNodeText, setNewNodeText] = useState('');
  const [isAddingNode, setIsAddingNode] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const colors = [
    'bg-purple-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-orange-500',
    'bg-red-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-teal-500'
  ];

  const addNode = (parentId?: string) => {
    if (!newNodeText.trim()) {
      toast.error("Please enter text for the new node");
      return;
    }

    const parentNode = parentId ? nodes.find(n => n.id === parentId) : nodes[0];
    const level = parentNode ? parentNode.level + 1 : 0;
    const color = colors[level % colors.length];
    
    // Calculate position around parent
    const angle = Math.random() * 2 * Math.PI;
    const distance = 120 + level * 20;
    const x = parentNode ? parentNode.x + Math.cos(angle) * distance : 400;
    const y = parentNode ? parentNode.y + Math.sin(angle) * distance : 300;

    const newNode: MindMapNode = {
      id: `node-${Date.now()}`,
      text: newNodeText,
      x: Math.max(50, Math.min(750, x)),
      y: Math.max(50, Math.min(550, y)),
      level,
      parentId,
      color
    };

    setNodes(prev => [...prev, newNode]);
    
    if (parentId) {
      setConnections(prev => [...prev, { from: parentId, to: newNode.id }]);
    }

    setNewNodeText('');
    setIsAddingNode(false);
    toast.success("Node added successfully!");
  };

  const deleteNode = (nodeId: string) => {
    if (nodeId === 'root') {
      toast.error("Cannot delete the root node");
      return;
    }

    setNodes(prev => prev.filter(n => n.id !== nodeId && n.parentId !== nodeId));
    setConnections(prev => prev.filter(c => c.from !== nodeId && c.to !== nodeId));
    toast.success("Node deleted");
  };

  const updateNodePosition = (nodeId: string, x: number, y: number) => {
    setNodes(prev => prev.map(node => 
      node.id === nodeId ? { ...node, x, y } : node
    ));
  };

  const generateSubIdeas = async (nodeId: string) => {
    const node = nodes.find(n => n.id === nodeId);
    if (!node) return;

    toast.info("Generating AI sub-ideas...");
    
    // Simulate AI generation
    setTimeout(() => {
      const subIdeas = [
        'Related Concept A',
        'Implementation B',
        'Alternative C'
      ];

      subIdeas.forEach((idea, index) => {
        const angle = (index / subIdeas.length) * 2 * Math.PI;
        const distance = 150;
        const x = node.x + Math.cos(angle) * distance;
        const y = node.y + Math.sin(angle) * distance;
        const color = colors[(node.level + 1) % colors.length];

        const newNode: MindMapNode = {
          id: `ai-${Date.now()}-${index}`,
          text: idea,
          x: Math.max(50, Math.min(750, x)),
          y: Math.max(50, Math.min(550, y)),
          level: node.level + 1,
          parentId: nodeId,
          color
        };

        setNodes(prev => [...prev, newNode]);
        setConnections(prev => [...prev, { from: nodeId, to: newNode.id }]);
      });

      toast.success("AI sub-ideas generated!");
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Map className="w-5 h-5 text-blue-600" />
            <span>Interactive Mind Map</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex space-x-2">
            <Input
              placeholder="Enter new idea..."
              value={newNodeText}
              onChange={(e) => setNewNodeText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addNode(selectedNode || 'root')}
              className="flex-1"
            />
            <Button
              onClick={() => addNode(selectedNode || 'root')}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Node
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="flex items-center space-x-1">
              <span>Nodes: {nodes.length}</span>
            </Badge>
            <Badge variant="outline" className="flex items-center space-x-1">
              <span>Connections: {connections.length}</span>
            </Badge>
            {selectedNode && (
              <Badge variant="default" className="flex items-center space-x-1">
                <span>Selected: {nodes.find(n => n.id === selectedNode)?.text}</span>
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Mind Map Canvas */}
      <Card className="p-4">
        <div className="relative bg-gray-50 rounded-lg overflow-hidden" style={{ height: '600px' }}>
          <svg
            ref={svgRef}
            className="absolute inset-0 w-full h-full"
            style={{ zIndex: 1 }}
          >
            {/* Render connections */}
            {connections.map(conn => {
              const fromNode = nodes.find(n => n.id === conn.from);
              const toNode = nodes.find(n => n.id === conn.to);
              if (!fromNode || !toNode) return null;

              return (
                <line
                  key={`${conn.from}-${conn.to}`}
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke="#6366f1"
                  strokeWidth="2"
                  opacity="0.6"
                />
              );
            })}
          </svg>

          {/* Render nodes */}
          {nodes.map(node => (
            <div
              key={node.id}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 ${
                selectedNode === node.id ? 'scale-110 shadow-lg' : 'hover:scale-105'
              }`}
              style={{
                left: node.x,
                top: node.y,
                zIndex: 2
              }}
              onClick={() => setSelectedNode(node.id)}
              onDoubleClick={() => generateSubIdeas(node.id)}
            >
              <div className={`${node.color} text-white px-4 py-2 rounded-full shadow-md min-w-max max-w-xs`}>
                <div className="text-sm font-medium text-center truncate">
                  {node.text}
                </div>
              </div>
              
              {selectedNode === node.id && (
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 flex space-x-1">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={(e) => {
                      e.stopPropagation();
                      generateSubIdeas(node.id);
                    }}
                    className="h-6 w-6 p-0"
                  >
                    <Brain className="w-3 h-3" />
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={(e) => {
                      e.stopPropagation();
                      setNewNodeText('');
                      setIsAddingNode(true);
                    }}
                    className="h-6 w-6 p-0"
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                  {node.id !== 'root' && (
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNode(node.id);
                      }}
                      className="h-6 w-6 p-0"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Instructions */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardContent className="pt-6">
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Click to select a node</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Double-click for AI sub-ideas</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>Use buttons to add/delete</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MindMap;
