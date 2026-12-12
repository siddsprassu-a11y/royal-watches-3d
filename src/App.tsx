import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { WatchScrollStage } from './components/WatchScrollStage';
import { HorologySections } from './components/HorologySections';
import { PrivateInquiryModal } from './components/PrivateInquiryModal';
import { LuxuryFrame } from './components/LuxuryFrame';
import { AudioToggle } from './components/AudioToggle';

export function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#030303] text-white/90">
      <LuxuryFrame />
      <Navbar onDiscoverClick={() => setInquiryOpen(true)} />
      <main className="relative">
        <WatchScrollStage onDiscoverClick={() => setInquiryOpen(true)} />
        <HorologySections onDiscoverClick={() => setInquiryOpen(true)} />
      </main>
      <AudioToggle />
      <PrivateInquiryModal open={inquiryOpen} onClose={() => setInquiryOpen(false)} />
    </div>
  );
}

export default App;
