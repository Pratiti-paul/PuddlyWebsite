import { Apple, BadgeCheck, MonitorDown, Scale } from 'lucide-react';
import { motion } from 'framer-motion';
import { PrimaryButton, fadeUp, releasesUrl } from './ui.jsx';

export default function Download() {
  return (
    <section id="download" className="section-shell py-20">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="soft-card relative overflow-hidden px-6 py-14 text-center sm:px-10"
      >
        <div className="absolute left-10 top-8 text-3xl">♡</div>
        <div className="absolute right-12 top-12 text-3xl">💧</div>
        <div className="absolute bottom-8 left-1/4 text-2xl">✦</div>
        <h2 className="text-4xl font-extrabold leading-tight text-puddly-text sm:text-5xl">Ready to stay hydrated?</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-puddly-muted">
          Download Puddly from GitHub Releases and let a sweet little companion make water breaks feel effortless.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <PrimaryButton href={releasesUrl} icon={Apple}>
            🍎 Download for macOS
          </PrimaryButton>
          <PrimaryButton href={releasesUrl} icon={MonitorDown}>
            🪟 Download for Windows
          </PrimaryButton>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-bold text-puddly-muted">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-soft">
            <BadgeCheck className="h-4 w-4 text-puddly-button" /> Version from Releases
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-soft">
            <Scale className="h-4 w-4 text-puddly-button" /> MIT License
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-soft">
            <BadgeCheck className="h-4 w-4 text-puddly-button" /> Open Source
          </span>
        </div>
      </motion.div>
    </section>
  );
}
