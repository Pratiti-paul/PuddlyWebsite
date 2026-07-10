import { Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeader, fadeUp } from './ui.jsx';

export default function Demo() {
  return (
    <section className="section-shell py-20">
      <SectionHeader eyebrow="Tiny ritual, big smile" title="A reminder that feels welcome">
        See how Puddly walks onto your desktop, reminds you to stay hydrated and quietly walks away.
      </SectionHeader>
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="soft-card mx-auto overflow-hidden p-4"
      >
        <div className="relative aspect-video overflow-hidden rounded-[8px] bg-gradient-to-br from-white via-puddly-accent/70 to-[#DDF4FF]">
          <div className="absolute left-6 right-6 top-6 flex h-10 items-center gap-2 rounded-full border border-puddly-border bg-white/85 px-4 shadow-soft">
            <span className="h-3 w-3 rounded-full bg-[#FF8E8E]" />
            <span className="h-3 w-3 rounded-full bg-[#FFD36E]" />
            <span className="h-3 w-3 rounded-full bg-[#88E1B4]" />
            <span className="ml-3 text-xs font-bold text-puddly-muted">Puddly desktop demo</span>
          </div>
          <motion.div
            className="absolute bottom-16 left-1/2 flex -translate-x-1/2 items-center gap-5 rounded-[8px] border border-puddly-border bg-white/90 p-5 shadow-float backdrop-blur"
            animate={{ x: [-18, 18, -18] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="text-5xl">💧</span>
            <div>
              <p className="text-lg font-extrabold text-puddly-text">Time for water?</p>
              <p className="text-sm text-puddly-muted">I walked all this way to ask nicely.</p>
              <div className="mt-3 flex gap-2">
                <span className="rounded-full bg-puddly-button px-3 py-1 text-xs font-bold text-white">I Drank</span>
                <span className="rounded-full border border-puddly-border bg-white px-3 py-1 text-xs font-bold text-puddly-text">Snooze</span>
              </div>
            </div>
          </motion.div>
          <div className="absolute inset-0 grid place-items-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-white/82 text-puddly-button shadow-float backdrop-blur">
              <Play className="h-7 w-7 fill-current" />
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
