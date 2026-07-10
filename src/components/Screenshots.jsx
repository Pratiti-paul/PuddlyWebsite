import { motion } from 'framer-motion';
import { SectionHeader, fadeUp } from './ui.jsx';

const shots = [
  ['Desktop reminder', 'A tiny walking companion arrives with a friendly message.'],
  ['Tray controls', 'Quick access to pause, snooze, and adjust reminders.'],
  ['Preferences', 'Set reminder intervals and choose where Puddly appears.'],
];

export default function Screenshots() {
  return (
    <section id="screenshots" className="section-shell py-20">
      <SectionHeader eyebrow="Screenshots" title="Soft little moments across your desktop">
        Drop in real app screenshots later. The gallery is ready with responsive, polished frames.
      </SectionHeader>
      <div className="grid gap-5 lg:grid-cols-3">
        {shots.map(([title, text], index) => (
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
            <div className="aspect-[4/3] overflow-hidden rounded-[8px] border border-puddly-border bg-gradient-to-br from-white via-puddly-accent/65 to-[#DDF4FF] p-4">
              <div className="mb-4 flex h-8 items-center gap-2 rounded-full bg-white/80 px-3 shadow-soft">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF8E8E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFD36E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#88E1B4]" />
              </div>
              <div className="grid h-[calc(100%-48px)] place-items-center rounded-[8px] border border-dashed border-puddly-border bg-white/55">
                <div className="text-center">
                  <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-full bg-puddly-accent text-4xl">
                    💧
                  </div>
                  <p className="text-sm font-extrabold text-puddly-text">{title}</p>
                </div>
              </div>
            </div>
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
