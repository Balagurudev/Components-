export interface Industry {
  id: string;
  name: string;
  description: string;
  challenges: string[];
  solutions: string[];
  useCases: string[];
  benefits: string[];
  recommendedRobotTypeIds: string[];
}

export const MOCK_INDUSTRIES: Industry[] = [
  {
    id: 'education',
    name: 'Education',
    description: 'Robotics solutions for schools, colleges, and innovation labs.',
    challenges: ['Limited practical exposure', 'Engagement issues', 'Resource constraints'],
    solutions: ['Robotics lab setup', 'STEM Learning Programs', 'Workshops'],
    useCases: ['Teaching assistant', 'Competitions', 'Practical experiments'],
    benefits: ['Enhanced learning', 'Skill development', 'Future-readiness'],
    recommendedRobotTypeIds: ['standing-humanoid', 'wheeled-delivery'],
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    description: 'Supporting medical professionals and patients.',
    challenges: ['High workload', 'Patient monitoring', 'Logistics'],
    solutions: ['Automated delivery', 'Patient assistance', 'Remote monitoring'],
    useCases: ['Hospitals', 'Nursing homes', 'Rehabilitation'],
    benefits: ['Efficiency', 'Safety', '24/7 Support'],
    recommendedRobotTypeIds: ['wheeled-delivery', 'standing-humanoid'],
  },
  {
    id: 'defence',
    name: 'Defence',
    description: 'Advanced robotics for security and defense applications.',
    challenges: ['Hazardous environments', 'Surveillance', 'Logistics supply'],
    solutions: ['Patrol routines', 'Remote operations', 'Load carriers'],
    useCases: ['Border patrol', 'Base security', 'Equipment transport'],
    benefits: ['Risk reduction', 'Enhanced surveillance', 'Operational efficiency'],
    recommendedRobotTypeIds: ['custom', 'wheeled-delivery'],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    description: 'Streamlining supply chain operations.',
    challenges: ['Inefficient sorting', 'High labor costs', 'Inventory tracking'],
    solutions: ['Automated transport', 'Inventory scanning', 'Sorting bots'],
    useCases: ['Warehouses', 'Distribution centers', 'Last-mile delivery'],
    benefits: ['Speed', 'Accuracy', 'Cost reduction'],
    recommendedRobotTypeIds: ['wheeled-delivery', 'custom'],
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    description: 'Elevating guest experiences with robotics.',
    challenges: ['Staff shortages', 'Guest wait times', 'Room service efficiency'],
    solutions: ['Robotic reception', 'Automated room service', 'Concierge bots'],
    useCases: ['Hotels', 'Restaurants', 'Events'],
    benefits: ['Unique experience', 'Faster service', 'Reduced staff load'],
    recommendedRobotTypeIds: ['standing-humanoid', 'wheeled-delivery'],
  },
  {
    id: 'industrial',
    name: 'Industrial Automation',
    description: 'Modernizing manufacturing and production.',
    challenges: ['Quality control', 'Repetitive tasks', 'Safety hazards'],
    solutions: ['Robotic arms', 'Autonomous transport', 'Inspection bots'],
    useCases: ['Factories', 'Assembly lines', 'Quality labs'],
    benefits: ['Precision', 'Safety', 'Continuous operation'],
    recommendedRobotTypeIds: ['custom', 'wheeled-delivery'],
  },
  {
    id: 'home-support',
    name: 'Home Support',
    description: 'Personal assistance for daily living.',
    challenges: ['Elderly care', 'Chores', 'Home security'],
    solutions: ['Companion bots', 'Cleaning robots', 'Monitoring systems'],
    useCases: ['Private residences', 'Assisted living', 'Smart homes'],
    benefits: ['Independence', 'Convenience', 'Peace of mind'],
    recommendedRobotTypeIds: ['standing-humanoid', 'wheeled-delivery'],
  }
];
