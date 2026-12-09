import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CapabilitiesWorkflowSection } from './components/CapabilitiesWorkflowSection';
import { SpecimensSection } from './components/SpecimensSection';
import { BackgroundContactSection } from './components/BackgroundContactSection';
import { CvPreviewModal } from './components/CvPreviewModal';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0D14] text-[#0F172A]">
        <Navbar />
        <main>
          <HeroSection onOpenCvPreview={() => setCvModalOpen(true)} />
          <CapabilitiesWorkflowSection />
          <SpecimensSection />
          <BackgroundContactSection onOpenCvPreview={() => setCvModalOpen(true)} />
        </main>
        <CvPreviewModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}
