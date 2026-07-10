import { Apple, Github, MonitorDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { PuddlyCharacter, PrimaryButton, SecondaryButton, fadeUp, releasesUrl, repoUrl } from './ui.jsx';

export default function Hero() {
  return (
    <section id="top" className="section-shell grid min-h-[760px] items-center gap-12 pb-20 pt-32 lg:grid-cols-[1.02fr_0.98fr] lg:pt-28">
      <motion.div
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.11 }}
        className="max-w-2xl text-center lg:text-left"
      >
        <motion.div
          variants={fadeUp}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-puddly-border bg-white/75 px-4 py-2 text-sm font-bold text-puddly-pink shadow-soft backdrop-blur"
        >
          <span>💧</span>
          Electron companion for macOS and Windows
        </motion.div>
        <motion.h1
          variants={fadeUp}
          className="text-5xl font-extrabold leading-[1.04] text-puddly-text sm:text-6xl lg:text-7xl"
        >
          Meet Puddly 💧
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-5 text-2xl font-semibold text-puddly-pink">
          Your adorable desktop hydration companion.
        </motion.p>
        <motion.p variants={fadeUp} className="mt-5 text-lg leading-8 text-puddly-muted">
          A cute desktop companion that gently reminds you to drink water through adorable animations
          and interactive conversations.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
          <PrimaryButton href={releasesUrl} icon={Apple}>
            Download for macOS
          </PrimaryButton>
          <PrimaryButton href={releasesUrl} icon={MonitorDown}>
            Download for Windows
          </PrimaryButton>
          <SecondaryButton href={repoUrl} icon={Github}>
            View on GitHub
          </SecondaryButton>
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative"
      >
        <div className="absolute inset-x-8 top-8 h-72 rounded-full bg-puddly-accent/70 blur-3xl" />
        <PuddlyCharacter />
      </motion.div>
    </section>
  );
}
