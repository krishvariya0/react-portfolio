//
import './Icon.css';

function Icon({ icon: IconComponent, size = 24, className, title, ...props }) {
  return (
    <span 
      className={'icon ' + (className || '')}
      role={title ? 'img' : 'presentation'}
      aria-hidden={!title}
      aria-label={title}
      {...props}
    >
      <IconComponent size={size} />
    </span>
  );
}

// PropTypes removed to resolve import issues

export default Icon;
