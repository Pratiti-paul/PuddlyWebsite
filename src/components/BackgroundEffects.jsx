import { motion } from 'framer-motion';

const decorations = [
  { label: '💧', className: 'left-[7%] top-28 text-2xl', duration: 6 },
  { label: '♡', className: 'right-[10%] top-40 text-2xl text-puddly-pink', duration: 7 },
  { label: '✦', className: 'left-[18%] top-[34rem] text-xl text-puddly-pinkSoft', duration: 5.5 },
  { label: '💧', className: 'right-[18%] top-[52rem] text-3xl', duration: 7.5 },
  { label: '✧', className: 'left-[8%] top-[82rem] text-2xl text-puddly-pink', duration: 6.5 },
  { label: '♡', className: 'right-[7%] top-[108rem] text-xl text-puddly-pinkSoft', duration: 5.8 },
];

export default function BackgroundEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-20 top-20 h-80 w-80 rounded-full bg-puddly-accent/55 blur-3xl" />
      <div className="absolute right-[-7rem] top-[28rem] h-96 w-96 rounded-full bg-[#C6EBFF]/45 blur-3xl" />
      <div className="absolute bottom-10 left-1/3 h-96 w-96 rounded-full bg-puddly-pinkSoft/30 blur-3xl" />
      {decorations.map((item) => (
        <motion.span
          key={`${item.label}-${item.className}`}
          className={`absolute ${item.className}`}
          animate={{ y: [0, -22, 0], opacity: [0.35, 0.75, 0.35] }}
          transition={{ duration: item.duration, repeat: Infinity, ease: 'easeInOut' }}
        >
          {item.label}
        </motion.span>
      ))}
    </div>
  );
}
