'use client';
import ImageReveal from '../../widgets/ImageReveal';

export default function Page() {
  const imagesData = [
    { id: 1, alt: "Smart Factory", desc: "Automated production line visualization.", src: "https://images.unsplash.com/photo-1565439390230-019e13a4fc2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 2, alt: "IoT Sensors", desc: "Real-time edge computing networks.", src: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 3, alt: "Data Analytics", desc: "Predictive maintenance metrics.", src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" }
  ];

  return (
    <main className="bg-[#03010a] min-h-screen pt-32 px-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-10">Image Reveal</h1>
        <ImageReveal images={imagesData} />
      </div>
    </main>
  );
}
