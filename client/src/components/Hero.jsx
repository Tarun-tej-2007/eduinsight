import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Zap, Brain } from 'lucide-react';
import VideoPlayer from './VideoPlayer';

const BADGES = [
  { icon: BarChart3, label: 'Powered by Data' },
  { icon: Zap, label: 'Real-time Insights' },
  { icon: Brain, label: 'AI-driven Decisions' },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black pt-16">
      {/* Background video */}
      <VideoPlayer />

      {/* Radial glow */}
      
       
    </section>
  );
}
