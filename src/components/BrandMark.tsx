import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

export function BrandLogo({ className = '' }: { className?: string }) {
  return (
    <Link
      to="/"
      className={`inline-flex items-baseline gap-1.5 text-[#111111] tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-[#215BFF] rounded-sm ${className}`}
      aria-label="AB Innovate Home"
    >
      <span className="text-lg sm:text-[19px] font-extrabold tracking-tighter">AB</span>
      <span className="text-lg sm:text-[19px] font-normal tracking-tight">Innovate</span>
    </Link>
  );
}

export function BlueAsterisk({
  className = '',
  size = 110,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g stroke="#215BFF" strokeWidth="18" strokeLinecap="round">
        <line x1="60" y1="14" x2="60" y2="106" />
        <line x1="20" y1="37" x2="100" y2="83" />
        <line x1="100" y1="37" x2="20" y2="83" />
      </g>
    </svg>
  );
}

export function SparkleStar({
  className = '',
  size = 20,
  color = '#215BFF',
}: {
  className?: string;
  size?: number;
  color?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
        fill={color}
      />
    </svg>
  );
}

export function HeroAbstractVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="relative w-full h-[240px] sm:h-[360px] lg:h-[460px] flex items-center justify-center pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Soft radial electric-blue ambient glow */}
      <motion.div
        className="absolute w-52 h-52 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 42% 45%, rgba(33,91,255,0.92) 0%, rgba(59,130,246,0.52) 45%, rgba(147,197,253,0.18) 72%, rgba(255,255,255,0) 100%)',
          filter: 'blur(26px)',
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.06, 1],
                x: [0, 8, -4, 0],
                y: [0, -8, 4, 0],
              }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 10, repeat: Infinity, ease: 'easeInOut' }
        }
      />

      {/* Secondary soft cyan-blue halo */}
      <div
        className="absolute -top-6 right-8 w-44 h-44 rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(96,165,250,0.45) 0%, rgba(255,255,255,0) 70%)',
          filter: 'blur(28px)',
        }}
      />

      {/* Thin elliptical orbit rings inspired by reference */}
      <motion.svg
        viewBox="0 0 420 420"
        className="relative w-[230px] h-[230px] sm:w-[360px] sm:h-[360px] lg:w-[430px] lg:h-[430px]"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 48, repeat: Infinity, ease: 'linear' }
        }
      >
        <ellipse
          cx="210"
          cy="210"
          rx="168"
          ry="112"
          transform="rotate(-32 210 210)"
          fill="none"
          stroke="#215BFF"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="132"
          ry="178"
          transform="rotate(24 210 210)"
          fill="none"
          stroke="#215BFF"
          strokeOpacity="0.18"
          strokeWidth="0.9"
        />
        <circle
          cx="210"
          cy="210"
          r="155"
          fill="none"
          stroke="#215BFF"
          strokeOpacity="0.14"
          strokeDasharray="3 7"
          strokeWidth="1"
        />
      </motion.svg>

      {/* Crisp floating star accents */}
      <motion.div
        className="absolute top-14 right-16 sm:top-16 sm:right-20"
        animate={prefersReducedMotion ? undefined : { scale: [1, 1.18, 1], opacity: [0.85, 1, 0.85] }}
        transition={prefersReducedMotion ? undefined : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <SparkleStar size={18} color="#1E40AF" />
      </motion.div>

      <div className="absolute bottom-24 left-12 sm:left-16 opacity-60">
        <SparkleStar size={11} color="#215BFF" />
      </div>
    </div>
  );
}
