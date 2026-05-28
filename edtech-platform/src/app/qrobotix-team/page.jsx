'use client';
import QrobotixTeam from '../../widgets/QrobotixTeam';

export default function Page() {
  return (
    <main className="bg-[#03010a] min-h-screen pt-32 px-10">
      <div className="max-w-[1440px] mx-auto">
        <h1 className="text-4xl font-bold text-white mb-10">Qrobotix Team</h1>
        <div className="relative border border-white/10 rounded-2xl overflow-hidden min-h-[800px]">
          <QrobotixTeam />
        </div>
      </div>
    </main>
  );
}
