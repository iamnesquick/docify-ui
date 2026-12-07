import './Button.css'

/////  PROPS  /////
// variant:   'primary' | 'secondary' | 'danger'
// size:      'medium' | 'small'
// loading:   shows "Зачекайте..." and blocks clicks
// fullWidth: stretches the button to the parent width

function Button({
  children,
  variant = 'primary',
  size = 'medium',
  type = 'button',
  disabled = false,
  loading = false,
  fullWidth = false,
  onClick,
}) {
  let buttonClass = 'btn btn-' + variant + ' btn-' + size
  if (fullWidth) {
    buttonClass += ' btn-full'
  }

  return (
    <button
      type={type}
      className={buttonClass}
      disabled={disabled || loading}
      aria-busy={loading}
      onClick={onClick}
    >
      {loading ? 'Зачекайте...' : children}
    </button>
  )
}

export default Button
