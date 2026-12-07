/////  RESULT ICON  /////
// type: 'valid' | 'revoked' | 'invalid'
// drawn with a stroke, so the CSS can "draw" it once when the result appears

const iconShape = {
  valid: <path d="M6 12.5l4 4 8-9" pathLength="1" />,
  revoked: (
    <>
      <path d="M12 6.5v7" pathLength="1" />
      <circle cx="12" cy="17.5" r="1.2" />
    </>
  ),
  invalid: <path d="M7 7l10 10M17 7L7 17" pathLength="1" />,
}

function ResultIcon({ type }) {
  return (
    <span className="result-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="36" height="36">
        {iconShape[type]}
      </svg>
    </span>
  )
}

export default ResultIcon