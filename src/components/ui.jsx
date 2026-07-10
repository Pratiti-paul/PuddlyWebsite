import { motion } from 'framer-motion';

export const releasesUrl = 'https://github.com/Pratiti-paul/Puddly/releases';
export const repoUrl = 'https://github.com/Pratiti-paul/Puddly';

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export function SectionHeader({ eyebrow, title, children }) {
  return (
    <motion.div
      className="mx-auto mb-12 max-w-2xl text-center"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-puddly-pink">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold leading-tight text-puddly-text sm:text-4xl">{title}</h2>
      {children ? <p className="mt-4 text-base leading-7 text-puddly-muted sm:text-lg">{children}</p> : null}
    </motion.div>
  );
}

export function PrimaryButton({ href, children, icon: Icon }) {
  return (
    <motion.a
      href={href}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-puddly-button px-6 py-3 text-sm font-bold text-white shadow-float transition-colors hover:bg-puddly-buttonHover focus:outline-none focus:ring-4 focus:ring-puddly-accent"
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.98 }}
    >
      {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
      {children}
    </motion.a>
  );
}

export function SecondaryButton({ href, children, icon: Icon }) {
  return (
    <motion.a
      href={href}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-puddly-border bg-white/80 px-6 py-3 text-sm font-bold text-puddly-text shadow-soft transition-colors hover:border-puddly-pink hover:bg-white focus:outline-none focus:ring-4 focus:ring-puddly-accent"
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.98 }}
    >
      {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
      {children}
    </motion.a>
  );
}

export function PuddlyMark({ className = 'h-10 w-10' }) {
  return (
    <span
      className={`${className} puddly-gradient relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[8px] shadow-soft`}
      aria-hidden="true"
    >
      <span className="absolute left-2 top-2 h-2 w-2 rounded-full bg-white/70" />
      <span className="text-lg">💧</span>
    </span>
  );
}

export function PuddlyCharacter() {
  return (
    <motion.div
      className="relative mx-auto h-[360px] w-full max-w-[380px] sm:h-[430px]"
      animate={{ y: [0, -16, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      aria-label="Puddly character illustration"
    >
      <motion.span
        className="absolute left-8 top-20 text-3xl"
        animate={{ y: [0, 18, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        💧
      </motion.span>
      <motion.span
        className="absolute right-2 top-24 text-2xl"
        animate={{ y: [8, -12, 8], rotate: [0, 12, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        ✦
      </motion.span>
      <motion.span
        className="absolute bottom-28 left-4 text-2xl"
        animate={{ y: [0, -12, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        ♡
      </motion.span>
      <div className="absolute inset-x-8 bottom-8 h-16 rounded-full bg-puddly-pinkSoft/20 blur-2xl" />
      <div className="absolute left-1/2 top-8 h-[300px] w-[220px] -translate-x-1/2 rounded-[48%_48%_46%_46%] bg-gradient-to-br from-puddly-pink via-puddly-pinkSoft to-puddly-accent shadow-float sm:h-[360px] sm:w-[260px]">
        <div className="absolute left-12 top-16 h-10 w-7 rounded-full bg-white/38 blur-sm" />
        <div className="absolute left-1/2 top-32 flex w-28 -translate-x-1/2 items-center justify-between sm:top-40">
          <span className="h-4 w-4 rounded-full bg-puddly-text" />
          <span className="h-4 w-4 rounded-full bg-puddly-text" />
        </div>
        <div className="absolute left-1/2 top-44 h-8 w-20 -translate-x-1/2 rounded-b-full border-b-[5px] border-puddly-text sm:top-52" />
        <div className="absolute -left-5 top-48 h-8 w-14 rotate-[-18deg] rounded-full bg-puddly-pinkSoft" />
        <div className="absolute -right-5 top-48 h-8 w-14 rotate-[18deg] rounded-full bg-puddly-pinkSoft" />
        <div className="absolute bottom-5 left-14 h-10 w-8 rounded-full bg-white/80" />
        <div className="absolute bottom-5 right-14 h-10 w-8 rounded-full bg-white/80" />
      </div>
    </motion.div>
  );
}
