import './button.css';
import type { CSSProperties } from 'react';

export interface ButtonProps {
  /** Is this the principal call to action on the page? */
  primary?: boolean;
  /** Variant style for component-driven states */
  variant?: 'primary' | 'secondary';
  /** What background color to use */
  backgroundColor?: string;
  /** How large should the button be? */
  size?: 'small' | 'medium' | 'large';
  /** Button contents */
  label: string;
  /** Optional click handler */
  onClick?: () => void;
  /** Is the button disabled? */
  disabled?: boolean;
}

/** Primary UI component for user interaction */
export const Button = ({
  primary = false,
  variant,
  size = 'medium',
  backgroundColor,
  label,
  disabled = false,
  ...props
}: ButtonProps) => {
  const resolvedVariant = variant ?? (primary ? 'primary' : 'secondary');
  const mode = resolvedVariant === 'primary' ? 'storybook-button--primary' : 'storybook-button--secondary';
  const customStyle: CSSProperties | undefined = backgroundColor
    ? { '--button-custom-bg': backgroundColor } as CSSProperties
    : undefined;

  return (
    <button
      type="button"
      disabled={disabled}
      style={customStyle}
      className={[
        'storybook-button',
        `storybook-button--${size}`,
        mode,
        disabled ? 'storybook-button--disabled' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {label}
    </button>
  );
};
