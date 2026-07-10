import { Bug, Github, GitPullRequest, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { PrimaryButton, SecondaryButton, fadeUp, repoUrl } from './ui.jsx';

export default function OpenSource() {
  return (
    <section className="section-shell py-20">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="soft-card grid items-center gap-8 overflow-hidden p-8 md:grid-cols-[1.2fr_0.8fr] md:p-10"
      >
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-puddly-pink">Open source</p>
          <h2 className="text-3xl font-extrabold leading-tight text-puddly-text sm:text-4xl">
            Puddly is open source.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-puddly-muted">
            Explore the code, contribute ideas, report bugs, or star the repository to follow the desktop app as it grows.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href={repoUrl} icon={Github}>
              GitHub
            </PrimaryButton>
            <SecondaryButton href={repoUrl} icon={Star}>
              Star Repository
            </SecondaryButton>
          </div>
        </div>
        <div className="grid gap-3">
          {[
            [GitPullRequest, 'Contribute'],
            [Bug, 'Report bugs'],
            [Star, 'Star the project'],
          ].map(([Icon, label]) => (
            <div key={label} className="rounded-[8px] border border-puddly-border bg-white/70 p-4 shadow-soft">
              <Icon className="mb-3 h-6 w-6 text-puddly-button" />
              <p className="font-extrabold text-puddly-text">{label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
