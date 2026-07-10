import { motion } from 'framer-motion';
import { SectionHeader, fadeUp } from './ui.jsx';

const steps = [
  'Puddly waits quietly.',
  'Walks onto your desktop.',
  'Reminds you to drink water.',
  'You interact.',
  'Puddly reacts.',
  'Walks away.',
];

export default function HowItWorks() {
  return (
    <section className="mesh-band py-20">
      <div className="section-shell">
        <SectionHeader eyebrow="How it works" title="A tiny loop that feels delightful">
          Puddly turns a forgettable notification into a calm, animated interaction.
        </SectionHeader>
        <div className="relative grid gap-4 md:grid-cols-6">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-puddly-border md:block" />
          {steps.map((step, index) => (
            <motion.div
              key={step}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: index * 0.07 }}
              className="relative text-center"
            >
              <div className="soft-card mx-auto grid h-20 w-20 place-items-center rounded-full border-puddly-border bg-white text-2xl font-extrabold text-puddly-button">
                {index + 1}
              </div>
              <p className="mx-auto mt-4 max-w-36 text-sm font-bold leading-6 text-puddly-text">{step}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
