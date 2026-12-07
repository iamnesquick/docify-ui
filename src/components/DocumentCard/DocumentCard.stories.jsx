import DocumentCard from './DocumentCard'

export default {
  title: 'Компоненти/DocumentCard',
  component: DocumentCard,
  args: {
    onRevoke: () => {},
  },
}

const baseDocument = {
  title: 'Сертифікат про проходження курсу «Основи Excel»',
  ownerName: 'Ковальчук Ірина Петрівна',
  issueDate: '12.11.2026',
  code: 'DOC-2026-0142',
}

export const Valid = {
  args: { documentItem: { ...baseDocument, status: 'valid' } },
}

export const Revoked = {
  args: { documentItem: { ...baseDocument, status: 'revoked' } },
}

export const LongTitle = {
  args: {
    documentItem: {
      ...baseDocument,
      title: 'Свідоцтво про підвищення кваліфікації за програмою «Цифрова грамотність для працівників освіти»',
      status: 'valid',
    },
  },
}
