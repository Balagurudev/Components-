import FlashlightHeroWrapper from '../../widgets/FlashlightHeroWrapper';

export default function Page() {
  return (
    <main className="bg-[#03010a] min-h-screen pt-20">
      <FlashlightHeroWrapper className="min-h-[500px] flex items-center justify-center border border-white/10 rounded-2xl mx-10">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Flashlight Hero</h1>
          <p className="text-white/70">Move your mouse to reveal the background</p>
        </div>
      </FlashlightHeroWrapper>
    </main>
  );
}
