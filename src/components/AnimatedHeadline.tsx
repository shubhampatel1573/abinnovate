import { motion, useReducedMotion } from 'framer-motion';

interface AnimatedHeadlineProps {
  lines: string[];
  className?: string;
  as?: 'h1' | 'h2';
}

export function AnimatedHeadline({
  lines,
  className = '',
  as = 'h1',
}: AnimatedHeadlineProps) {
  const prefersReducedMotion = useReducedMotion();
  const Tag = as;

  return (
    <Tag className={`editorial-headline ${className}`}>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="block overflow-hidden pb-1">
          <motion.span
            className="block"
            initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.55,
              delay: prefersReducedMotion ? 0 : index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
