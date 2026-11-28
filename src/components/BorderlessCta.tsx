import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BaseProps {
  children: ReactNode;
  className?: string;
  tone?: 'light' | 'dark' | 'accent';
  showArrow?: boolean;
  onClick?: () => void;
}

interface LinkProps extends BaseProps {
  to: string;
  href?: never;
  type?: never;
  disabled?: never;
}

interface AnchorProps extends BaseProps {
  href: string;
  to?: never;
  type?: never;
  disabled?: never;
  external?: boolean;
}

interface ButtonProps extends BaseProps {
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  to?: never;
  href?: never;
}

type BorderlessCtaProps = LinkProps | AnchorProps | ButtonProps;

const TONE_CLASSES: Record<'light' | 'dark' | 'accent', string> = {
  light: 'text-[#FFFFFF] hover:text-[#7CC0F5]',
  dark: 'text-[#0D264C] hover:text-[#3D87C7]',
  accent: 'text-[#3D87C7] hover:text-[#0D264C]',
};

export function BorderlessCta(props: BorderlessCtaProps) {
  const {
    children,
    className = '',
    tone = 'dark',
    showArrow = true,
    onClick,
  } = props;

  const classes = `cta-borderless whitespace-nowrap shrink-0 ${TONE_CLASSES[tone]} ${className}`;

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} onClick={onClick} className={classes}>
        <span>{children}</span>
        {showArrow && <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    return (
      <a
        href={props.href}
        onClick={onClick}
        className={classes}
        {...(props.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        <span>{children}</span>
        {showArrow && <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
      </a>
    );
  }

  return (
    <button
      type={props.type || 'button'}
      disabled={props.disabled}
      onClick={onClick}
      className={`${classes} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      <span>{children}</span>
      {showArrow && <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
    </button>
  );
}
