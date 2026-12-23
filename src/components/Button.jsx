import Icon from './Icons'

export default function Button({
  variant = 'primary',
  icon,
  iconPosition = 'start',
  external = false,
  children,
  ...props
}) {
  const iconEl = icon && (
    <span className={`button-icon ${iconPosition}`} aria-hidden="true">
      <Icon name={icon} />
    </span>
  )

  const Tag = props.href ? 'a' : 'button'
  const externalProps =
    Tag === 'a' && external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  const buttonProps = Tag === 'button' && !props.type ? { type: 'button' } : {}

  return (
    <Tag
      className={`button ${variant}`}
      {...buttonProps}
      {...externalProps}
      {...props}
    >
      {iconPosition === 'start' && iconEl}
      <span>
        {children}
        {external && <span className="sr-only"> (opens in new tab)</span>}
      </span>
      {iconPosition === 'end' && iconEl}
    </Tag>
  )
}
