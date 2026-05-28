'use client';
import SpotlightGrid from '../../widgets/SpotlightGrid';
import { Database, ShieldAlert, Network, Zap } from 'lucide-react';

export default function Page() {
  const cards = [
    { title: "Data Storage", description: "Secure scalable data.", icon: Database },
    { title: "Cyber Security", description: "Advanced threat detection.", icon: ShieldAlert },
    { title: "Global Network", description: "Low latency routing.", icon: Network },
    { title: "Instant Compute", description: "Lightning fast processing.", icon: Zap }
  ];

  return (
    <main className="bg-[#03010a] min-h-screen py-20 px-10">
      <SpotlightGrid items={cards} />
    </main>
  );
}
