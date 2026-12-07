import StatusBadge from './StatusBadge'

export default {
  title: 'Компоненти/StatusBadge',
  component: StatusBadge,
  argTypes: {
    status: { control: 'select', options: ['valid', 'invalid', 'revoked'] },
  },
}

export const Valid = { args: { status: 'valid' } }

export const Invalid = { args: { status: 'invalid' } }

export const Revoked = { args: { status: 'revoked' } }

export const AllStatuses = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
      <StatusBadge status="valid" />
      <StatusBadge status="invalid" />
      <StatusBadge status="revoked" />
    </div>
  ),
}
