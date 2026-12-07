import MagneticButton from '../motion/MagneticButton';
import Icon from './Icon';
import './Button.css';

/**
 * Reusable pill CTA button aligned with the design system.
 * Variants: 'primary' | 'gold' | 'outline' | 'outline-light' | 'text'
 */
export default function Button({
  children,
  variant = 'primary',
  magnetic = true,
  arrow = true,
  href,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
  ...rest
}) {
  if (magnetic && variant !== 'text') {
    return (
      <MagneticButton
        href={href}
        onClick={onClick}
        variant={variant}
        arrow={arrow}
        className={`btn btn--${variant} ${className}`}
        disabled={disabled}
        {...rest}
      >
        {children}
      </MagneticButton>
    );
  }

  const classes = `btn btn--${variant} ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes} {...rest}>
        <span>{children}</span>
        {arrow && <Icon name="arrowRight" size={16} strokeWidth={1.5} className="btn__arrow" />}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled} {...rest}>
      <span>{children}</span>
      {arrow && <Icon name="arrowRight" size={16} strokeWidth={1.5} className="btn__arrow" />}
    </button>
  );
}
