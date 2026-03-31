import './input.css';

export interface InputProps {
  /** Input type */
  type?: 'text' | 'email' | 'password' | 'number' | 'search';
  /** Placeholder text */
  placeholder?: string;
  /** Input value */
  value?: string;
  /** Is this input disabled? */
  disabled?: boolean;
  /** Input size */
  size?: 'small' | 'medium' | 'large';
  /** Change handler */
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** Label for the input */
  label?: string;
}

/** Input UI component for user interaction */
export const Input = ({
  type = 'text',
  placeholder = '',
  value,
  disabled = false,
  size = 'medium',
  onChange,
  label,
  ...props
}: InputProps) => {
  return (
    <div className="storybook-input-wrapper">
      {label && <label className="storybook-input-label">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={onChange}
        className={[
          'storybook-input',
          `storybook-input--${size}`,
          disabled ? 'storybook-input--disabled' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
    </div>
  );
};
