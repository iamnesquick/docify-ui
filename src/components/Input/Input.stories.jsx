import Input from './Input'

export default {
  title: 'Компоненти/Input',
  component: Input,
  args: {
    id: 'doc-code',
    label: 'Код документа',
    placeholder: 'Наприклад, DOC-2026-0142',
    required: false,
    disabled: false,
  },
}

// focus state: click into the field or press Tab

export const Default = {}

export const WithHint = {
  args: { hint: 'Код надруковано під QR-кодом на документі' },
}

export const Filled = {
  args: { value: 'DOC-2026-0142', onChange: () => {} },
}

export const Required = {
  args: { id: 'email', label: 'Електронна пошта', type: 'email', placeholder: 'name@company.ua', required: true },
}

export const Error = {
  args: {
    value: 'DOC-12',
    onChange: () => {},
    error: 'Код має формат DOC-рік-номер, наприклад DOC-2026-0142',
  },
}

export const Disabled = {
  args: { disabled: true, value: 'DOC-2026-0142', onChange: () => {} },
}
