import { motion } from 'framer-motion';
import { SectionHeader, fadeUp } from './ui.jsx';

const shots = [
  ['/assets/ss1.png', 'Hydration reminder', 'Puddly gently asks for water with a friendly desktop prompt.'],
  ['/assets/ss2.png', 'Snooze response', 'A soft pause confirmation keeps the interaction cute and calm.'],
];

export default function Screenshots() {
  return (
    <section id="screenshots" className="section-shell py-20">
      <SectionHeader eyebrow="Screenshots" title="Soft little moments across your desktop">
        Real Puddly moments from the desktop experience, framed to show how gently the companion appears.
      </SectionHeader>
      <div className="grid gap-5 lg:grid-cols-2">
        {shots.map(([src, title, text], index) => (
          <motion.article
            key={title}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            whileHover={{ y: -8 }}
            className="soft-card overflow-hidden p-3"
          >
            <img
              src={src}
              alt={`${title} screenshot`}
              className="aspect-video w-full rounded-[8px] border border-puddly-border object-cover"
              loading="lazy"
            />
            <div className="p-4">
              <h3 className="font-extrabold text-puddly-text">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-puddly-muted">{text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
