import Icon from './Icon';
import './TextLink.css';

/** Secondary CTA: text + animated underline + sliding arrow. */
export default function TextLink({ href, children, arrow = true, className = '', ...rest }) {
  return (
    <a href={href} className={`tlink ${className}`} data-cursor="link" {...rest}>
      <span className="tlink__label">{children}</span>
      {arrow && <Icon name="arrowRight" size={16} strokeWidth={1.5} className="tlink__arrow" />}
    </a>
  );
}
