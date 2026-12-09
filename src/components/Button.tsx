import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';

type ButtonVariant = 'black' | 'blue' | 'outline' | 'link';
type IconDirection = 'right' | 'down' | 'up-right' | 'none';

interface ActionButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: ButtonVariant;
  icon?: IconDirection;
  className?: string;
  disabled?: boolean;
}

function renderIcon(icon: IconDirection) {
  switch (icon) {
    case 'right':
      return <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />;
    case 'down':
      return <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />;
    case 'up-right':
      return <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />;
    default:
      return null;
  }
}

export function ActionButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'black',
  icon = 'right',
  className = '',
  disabled = false,
}: ActionButtonProps) {
  const baseStyles =
    'group inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#215BFF] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variants: Record<ButtonVariant, string> = {
    black:
      'rounded-full bg-[#111111] text-white px-5 py-2.5 text-[13px] hover:bg-[#222222] active:scale-[0.98]',
    blue:
      'rounded-full bg-[#215BFF] text-white px-5 py-2.5 text-[13px] hover:bg-[#1A4AD9] shadow-[0_6px_18px_rgba(33,91,255,0.22)] active:scale-[0.98]',
    outline:
      'rounded-full border border-[#E5E7EB] bg-white text-[#111111] px-5 py-2.5 text-[13px] hover:border-[#215BFF] hover:text-[#215BFF] active:scale-[0.98]',
    link:
      'text-[13px] text-[#111111] border-b border-[#111111]/40 pb-0.5 hover:text-[#215BFF] hover:border-[#215BFF]',
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        <span>{children}</span>
        {renderIcon(icon)}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        <span>{children}</span>
        {renderIcon(icon)}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      <span>{children}</span>
      {renderIcon(icon)}
    </button>
  );
}
