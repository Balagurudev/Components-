'use client';
import MagicRings from '../../widgets/MagicRings';

export default function Page() {
  return (
    <main className="bg-[#03010a] min-h-screen pt-32">
      <div className="max-w-5xl mx-auto px-10 text-center relative">
        <h1 className="text-4xl font-bold text-white mb-10 relative z-10">Magic Rings</h1>
        <div className="w-full h-[600px] border border-white/10 rounded-2xl relative overflow-hidden">
          <MagicRings 
            color="#155EEF" 
            colorTwo="#00A2FF" 
            ringCount={8} 
            followMouse={true} 
            clickBurst={true}
          />
        </div>
      </div>
    </main>
  );
}
