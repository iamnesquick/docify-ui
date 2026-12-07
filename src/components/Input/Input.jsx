import './Input.css'

/////  PROPS  /////
// id:     required, links the <label> with the field
// hint:   grey helper text under the field
// error:  red message, replaces the hint and marks the field as invalid

function Input({
  id,
  label,
  type = 'text',
  value,
  placeholder,
  hint,
  error,
  required = false,
  disabled = false,
  onChange,
}) {
  const messageId = id + '-message'
  const hasMessage = Boolean(error || hint)

  let fieldClass = 'input-field'
  if (error) {
    fieldClass += ' input-field-error'
  }

  return (
    <div className="input">
      <label className="input-label" htmlFor={id}>
        {label}
        {required && <span className="input-required"> (обов'язково)</span>}
      </label>

      <input
        id={id}
        className={fieldClass}
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={hasMessage ? messageId : undefined}
        onChange={onChange}
      />

      {error && (
        <p className="input-message input-message-error" id={messageId}>
          <span aria-hidden="true">! </span>
          {error}
        </p>
      )}

      {!error && hint && (
        <p className="input-message" id={messageId}>
          {hint}
        </p>
      )}
    </div>
  )
}

export default Input
