export interface Capability {
  id: string;
  name: string;
  overview: string;
  businessValue: string;
}

export const MOCK_CAPABILITIES: Capability[] = [
  { id: 'ai-intel', name: 'AI Intelligence', overview: 'Adaptive AI decision making engine.', businessValue: 'Automates manual processes via ML.' },
  { id: 'computer-vision', name: 'Computer Vision', overview: 'Real-time 3D spatial awareness.', businessValue: 'Ensures safe collision-free navigation.' },
  { id: 'nav-systems', name: 'Navigation Systems', overview: 'Dynamic obstacle avoidance & mapping.', businessValue: 'Enables 100% autonomous logistics.' },
  { id: 'voice-interaction', name: 'Voice Interaction', overview: 'Context-aware natural language processing.', businessValue: 'Seamless human-robot communication.' },
  { id: 'object-handling', name: 'Object Handling', overview: 'Precise multi-axis item manipulation.', businessValue: 'Accelerates heavy industrial workflows.' },
  { id: 'safety-sensors', name: 'Safety Sensors', overview: 'Multi-layer hazard detection arrays.', businessValue: 'Guarantees human worker safety.' },
  { id: 'fleet-management', name: 'Fleet Management', overview: 'Centralized multi-robot swarm control.', businessValue: 'Prevents operational bottlenecks.' },
  { id: 'remote-monitoring', name: 'Remote Monitoring', overview: 'Real-time cloud diagnostics.', businessValue: 'Minimizes maintenance downtime.' },
  { id: 'modular-hardware', name: 'Modular Hardware', overview: 'Hot-swappable hardware architecture.', businessValue: 'Lowers total cost of ownership.' },
  { id: 'custom-software', name: 'Custom Software', overview: 'Seamless REST API enterprise integration.', businessValue: 'Unifies with existing IT stacks.' }
];
