import './StatusBadge.css'

/////  STATUSES  /////
// colour is never the only signal: every status has an icon and a text

const statusInfo = {
  valid: { text: 'Дійсний', icon: '✓' },
  invalid: { text: 'Не знайдено', icon: '✕' },
  revoked: { text: 'Відкликано', icon: '\u26A0\uFE0E' },
}

function StatusBadge({ status = 'valid' }) {
  const info = statusInfo[status]

  return (
    <span className={'badge badge-' + status}>
      <span className="badge-icon" aria-hidden="true">{info.icon}</span>
      {info.text}
    </span>
  )
}

export default StatusBadge
