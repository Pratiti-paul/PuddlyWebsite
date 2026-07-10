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
          <video
            className="h-full w-full object-cover"
            src="/assets/demo.mp4"
            controls
            playsInline
            preload="metadata"
            poster="/assets/ss1.png"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </motion.div>
    </section>
  );
}
