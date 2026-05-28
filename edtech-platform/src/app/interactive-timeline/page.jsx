'use client';
import InteractiveTimeline from '../../widgets/InteractiveTimeline';
import { Network, Database, ShieldAlert, Zap } from 'lucide-react';

export default function Page() {
  const timelineData = [
    { title: "Initialization", content: <div className="text-white/70 flex items-center gap-2"><Network size={16} /> System booting sequence.</div> },
    { title: "Data Ingestion", content: <div className="text-white/70 flex items-center gap-2"><Database size={16} /> Reading millions of records.</div> },
    { title: "Processing", content: <div className="text-white/70 flex items-center gap-2"><Zap size={16} /> Applying ML models.</div> },
    { title: "Security Check", content: <div className="text-white/70 flex items-center gap-2"><ShieldAlert size={16} /> Verifying integrity.</div> }
  ];

  return (
    <main className="bg-[#03010a] min-h-screen py-20 px-10">
      <InteractiveTimeline data={timelineData} />
    </main>
  );
}
