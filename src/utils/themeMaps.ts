/**
 * Maps Pokemon types to Tailwind CSS utility classes.
 *
 * WARNING: These class names must remain literal strings in source code.
 * Tailwind's build-time scanner detects them from the switch cases.
 * Do not construct them dynamically (e.g. `bg-${color}-50`) or they
 * will be purged in production builds.
 */
export const getTypeStyles = (type: string): { bg: string; text: string; border: string; glow: string } => {
  const normalized = type.toLowerCase(); // variable local interna
  switch (normalized) {
    case 'grass':
      return {
        bg: 'bg-emerald-50 dark:bg-emerald-950/40',
        text: 'text-emerald-700 dark:text-emerald-400',
        border: 'border-emerald-200 dark:border-emerald-900/50',
        glow: 'shadow-emerald-500/10 dark:shadow-emerald-500/5',
      };
    case 'fire':
      return {
        bg: 'bg-orange-50 dark:bg-orange-950/40',
        text: 'text-orange-700 dark:text-orange-400',
        border: 'border-orange-200 dark:border-orange-900/50',
        glow: 'shadow-orange-500/10 dark:shadow-orange-500/5',
      };
    case 'water':
      return {
        bg: 'bg-sky-50 dark:bg-sky-950/40',
        text: 'text-sky-700 dark:text-sky-400',
        border: 'border-sky-200 dark:border-sky-900/50',
        glow: 'shadow-sky-500/10 dark:shadow-sky-500/5',
      };
    case 'electric':
      return {
        bg: 'bg-amber-50 dark:bg-amber-950/40',
        text: 'text-amber-700 dark:text-amber-400',
        border: 'border-amber-200 dark:border-amber-900/50',
        glow: 'shadow-amber-500/10 dark:shadow-amber-500/5',
      };
    case 'poison':
      return {
        bg: 'bg-purple-50 dark:bg-purple-950/40',
        text: 'text-purple-700 dark:text-purple-400',
        border: 'border-purple-200 dark:border-purple-900/50',
        glow: 'shadow-purple-500/10 dark:shadow-purple-500/5',
      };
    case 'flying':
      return {
        bg: 'bg-indigo-50 dark:bg-indigo-950/40',
        text: 'text-indigo-700 dark:text-indigo-400',
        border: 'border-indigo-200 dark:border-indigo-900/50',
        glow: 'shadow-indigo-500/10 dark:shadow-indigo-500/5',
      };
    case 'bug':
      return {
        bg: 'bg-lime-50 dark:bg-lime-950/40',
        text: 'text-lime-700 dark:text-lime-400',
        border: 'border-lime-200 dark:border-lime-900/50',
        glow: 'shadow-lime-500/10 dark:shadow-lime-500/5',
      };
    case 'normal':
      return {
        bg: 'bg-slate-100 dark:bg-slate-800/40',
        text: 'text-slate-700 dark:text-slate-300',
        border: 'border-slate-200 dark:border-slate-700/50',
        glow: 'shadow-slate-500/10 dark:shadow-slate-500/5',
      };
    case 'ground':
      return {
        bg: 'bg-amber-100/50 dark:bg-amber-950/20',
        text: 'text-amber-800 dark:text-amber-400',
        border: 'border-amber-300/40 dark:border-amber-900/30',
        glow: 'shadow-amber-700/10 dark:shadow-amber-700/5',
      };
    case 'fairy':
      return {
        bg: 'bg-rose-50 dark:bg-rose-950/40',
        text: 'text-rose-600 dark:text-rose-400',
        border: 'border-rose-200 dark:border-rose-900/50',
        glow: 'shadow-rose-500/10 dark:shadow-rose-500/5',
      };
    case 'fighting':
      return {
        bg: 'bg-red-50 dark:bg-red-950/40',
        text: 'text-red-700 dark:text-red-400',
        border: 'border-red-200 dark:border-red-900/50',
        glow: 'shadow-red-500/10 dark:shadow-red-500/5',
      };
    case 'psychic':
      return {
        bg: 'bg-pink-50 dark:bg-pink-950/40',
        text: 'text-pink-700 dark:text-pink-400',
        border: 'border-pink-200 dark:border-pink-900/50',
        glow: 'shadow-pink-500/10 dark:shadow-pink-500/5',
      };
    case 'rock':
      return {
        bg: 'bg-stone-100 dark:bg-stone-900/50',
        text: 'text-stone-700 dark:text-stone-300',
        border: 'border-stone-200 dark:border-stone-800',
        glow: 'shadow-stone-500/10',
      };
    case 'ghost':
      return {
        bg: 'bg-violet-50 dark:bg-violet-950/40',
        text: 'text-violet-700 dark:text-violet-400',
        border: 'border-violet-200 dark:border-violet-900/50',
        glow: 'shadow-violet-500/10 dark:shadow-violet-500/5',
      };
    case 'ice':
      return {
        bg: 'bg-cyan-50 dark:bg-cyan-950/40',
        text: 'text-cyan-700 dark:text-cyan-400',
        border: 'border-cyan-200 dark:border-cyan-900/50',
        glow: 'shadow-cyan-500/10 dark:shadow-cyan-500/5',
      };
    case 'dragon':
      return {
        bg: 'bg-teal-50 dark:bg-teal-950/40',
        text: 'text-teal-700 dark:text-teal-400',
        border: 'border-teal-200 dark:border-teal-900/50',
        glow: 'shadow-teal-500/10 dark:shadow-teal-500/5',
      };
    case 'dark':
      return {
        bg: 'bg-zinc-800/10 dark:bg-zinc-900/60',
        text: 'text-zinc-800 dark:text-zinc-200',
        border: 'border-zinc-300 dark:border-zinc-800',
        glow: 'shadow-zinc-950/10',
      };
    case 'steel':
      return {
        bg: 'bg-slate-200/50 dark:bg-slate-800/60',
        text: 'text-slate-800 dark:text-slate-200',
        border: 'border-slate-300 dark:border-slate-700',
        glow: 'shadow-slate-400/10',
      };
    default:
      return {
        bg: 'bg-slate-50 dark:bg-slate-900/40',
        text: 'text-slate-700 dark:text-slate-400',
        border: 'border-slate-200 dark:border-slate-800',
        glow: 'shadow-slate-500/10',
      };
  }
};

/**
 * Maps Pokemon species colors to Tailwind CSS utility classes.
 *
 * WARNING: These class names must remain literal strings in source code.
 * Tailwind's build-time scanner detects them from the switch cases.
 * Do not construct them dynamically or they will be purged.
 */
export const getSpeciesColorStyles = (color: string): { bg: string; text: string; border: string; darkBg: string } => {
  const normalized = color.toLowerCase();
  switch (normalized) {
    case 'green':
      return {
        bg: 'bg-emerald-50/70',
        text: 'text-emerald-800',
        border: 'border-emerald-100',
        darkBg: 'dark:bg-emerald-950/20 dark:border-emerald-900/20',
      };
    case 'red':
      return {
        bg: 'bg-rose-50/70',
        text: 'text-rose-800',
        border: 'border-rose-100',
        darkBg: 'dark:bg-rose-950/20 dark:border-rose-900/20',
      };
    case 'blue':
      return {
        bg: 'bg-sky-50/70',
        text: 'text-sky-800',
        border: 'border-sky-100',
        darkBg: 'dark:bg-sky-950/20 dark:border-sky-900/20',
      };
    case 'yellow':
      return {
        bg: 'bg-amber-50/70',
        text: 'text-amber-800',
        border: 'border-amber-100',
        darkBg: 'dark:bg-amber-950/10 dark:border-amber-900/20',
      };
    case 'purple':
      return {
        bg: 'bg-purple-50/70',
        text: 'text-purple-800',
        border: 'border-purple-100',
        darkBg: 'dark:bg-purple-950/20 dark:border-purple-900/20',
      };
    case 'pink':
      return {
        bg: 'bg-pink-50/70',
        text: 'text-pink-800',
        border: 'border-pink-100',
        darkBg: 'dark:bg-pink-950/20 dark:border-pink-900/20',
      };
    case 'brown':
      return {
        bg: 'bg-amber-100/30',
        text: 'text-amber-900',
        border: 'border-amber-200/30',
        darkBg: 'dark:bg-amber-950/10 dark:border-amber-900/10',
      };
    case 'gray':
      return {
        bg: 'bg-slate-50/70',
        text: 'text-slate-800',
        border: 'border-slate-100',
        darkBg: 'dark:bg-slate-900/30 dark:border-slate-800/30',
      };
    case 'white':
      return {
        bg: 'bg-slate-50/50',
        text: 'text-slate-800',
        border: 'border-slate-100',
        darkBg: 'dark:bg-slate-800/10 dark:border-slate-700/20',
      };
    case 'black':
      return {
        bg: 'bg-neutral-100/50',
        text: 'text-neutral-800',
        border: 'border-neutral-200/50',
        darkBg: 'dark:bg-neutral-900/40 dark:border-neutral-850',
      };
    default:
      return {
        bg: 'bg-slate-50/50',
        text: 'text-slate-700',
        border: 'border-slate-100',
        darkBg: 'dark:bg-slate-900/30 dark:border-slate-800/30',
      };
  }
};
