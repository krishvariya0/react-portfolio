//
import './Button.css';

function Button({
  children,
  variant = 'primary',
  type = 'button',
  onClick,
  disabled,
  className,
  ...props
}) {
  return (
    <button
      type={type}
      className={'btn btn-' + variant + (className ? ' ' + className : '')}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}

// PropTypes removed to resolve import issues

export default Button;
