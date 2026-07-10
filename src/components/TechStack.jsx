import { Code2, Github, Layers3, Palette, PanelsTopLeft, Wind } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeader, fadeUp } from './ui.jsx';

const tech = [
  ['Electron', PanelsTopLeft],
  ['JavaScript', Code2],
  ['HTML', Layers3],
  ['CSS', Palette],
  ['GitHub', Github],
  ['Vite', Wind],
  ['Tailwind', Palette],
  ['Framer Motion', Wind],
];

export default function TechStack() {
  return (
    <section className="section-shell py-20">
      <SectionHeader eyebrow="Built with" title="A modern desktop app stack">
        Electron at the core, thoughtful frontend tooling around it, and an open repository for curious builders.
      </SectionHeader>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {tech.map(([label, Icon], index) => (
          <motion.div
            key={label}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: index * 0.035 }}
            whileHover={{ y: -5 }}
            className="soft-card flex items-center gap-3 p-4"
          >
            <span className="grid h-10 w-10 place-items-center rounded-[8px] bg-puddly-accent text-puddly-button">
              <Icon className="h-5 w-5" />
            </span>
            <span className="text-sm font-extrabold text-puddly-text">{label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
