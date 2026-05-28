'use client';
import StackingCards from '../../widgets/StackingCards';
import { Database, Server, ShieldAlert } from 'lucide-react';
export default function Page() {
  const items = [
    { title: "Phase 1: Discovery", description: "Identify core requirements." },
    { title: "Phase 2: Design", description: "Architect the solution." },
    { title: "Phase 3: Deployment", description: "Pushing to production environments." }
  ];

  return (
    <main className="bg-[#03010a] min-h-screen py-20 px-10">
      <StackingCards 
        title="Project Phases"
        subtitle="Our methodology ensures success."
        items={[
          { num: "01", title: "Discovery", desc: "Identify core requirements.", color: "#1e3a8a", icon: Database },
          { num: "02", title: "Design", desc: "Architect the solution.", color: "#312e81", icon: Server },
          { num: "03", title: "Deployment", desc: "Pushing to production environments.", color: "#111827", icon: ShieldAlert }
        ]} 
      />
    </main>
  );
}
