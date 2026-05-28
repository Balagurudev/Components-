'use client';
import DataGrowthOrbit from '../../widgets/DataGrowthOrbit';
import { Database, Server, ShieldAlert, Network } from 'lucide-react';

export default function Page() {
  return (
    <main className="bg-[#03010a] min-h-screen">
      <DataGrowthOrbit 
        nodes={[
          { icon: Database, text: "Data volumes double every two years." },
          { icon: Server, text: "Legacy systems struggle to keep up." },
          { icon: ShieldAlert, text: "Security risks increase exponentially." },
          { icon: Network, text: "Seamless integration becomes critical." }
        ]} 
      />
    </main>
  );
}
