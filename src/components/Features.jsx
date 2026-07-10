import { Bell, CloudSun, MessageCircle, Monitor, Settings2, Sparkles, Timer, Waves } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeader, fadeUp } from './ui.jsx';

const features = [
  { icon: Waves, title: 'Smart Hydration', text: 'Personalized reminders that keep your day gently on track.' },
  { icon: Sparkles, title: 'Cute Companion', text: 'An animated desktop character with a soft, friendly presence.' },
  { icon: Timer, title: 'Walking Animations', text: 'Puddly walks onto your screen instead of popping up abruptly.' },
  { icon: MessageCircle, title: 'Interactive Conversations', text: 'Respond with I Drank or Snooze and get a sweet reaction.' },
  { icon: CloudSun, title: 'Do Not Disturb', text: 'Pause reminders anytime when focus needs a quieter room.' },
  { icon: Settings2, title: 'Fully Customizable', text: 'Tune intervals, tray settings, and desktop position to your rhythm.' },
  { icon: Monitor, title: 'Native Desktop Experience', text: 'Always on top, tray integration, persistent preferences, macOS and Windows.' },
  { icon: Bell, title: 'Gentle Nudges', text: 'Hydration reminders that feel caring instead of noisy.' },
];

export default function Features() {
  return (
    <section id="features" className="section-shell py-20">
      <SectionHeader eyebrow="Features" title="Everything a tiny hydration friend needs">
        Soft reminders, playful interactions, and desktop-native controls designed to make hydration feel natural.
      </SectionHeader>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <motion.article
            key={feature.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.04 }}
            whileHover={{ y: -7 }}
            className="soft-card min-h-[210px] p-6"
          >
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-[8px] bg-puddly-accent text-puddly-button">
              <feature.icon className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-extrabold text-puddly-text">{feature.title}</h3>
            <p className="mt-3 text-sm leading-6 text-puddly-muted">{feature.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
