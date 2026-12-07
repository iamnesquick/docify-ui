// Test data for the prototype (there is no backend yet).
// In the real system these come from the database and the blockchain.

export const organizationName = 'Навчальний центр «SoftServe»'

export const startDocuments = [
  {
    code: 'DOC-2026-0142',
    title: 'Сертифікат про проходження курсу «Java Basics»',
    ownerName: 'Ковальчук Ірина Петрівна',
    issueDate: '12.11.2026',
    status: 'valid',
    hash: '0x7f3a9c2e41b8d05f6a1e9c3b72d4f8a0e6b5c1d9',
  },
  {
    code: 'DOC-2026-0137',
    title: 'Свідоцтво про здачу атестації «Prompt Engineering»',
    ownerName: 'Мельник Олег Вікторович',
    issueDate: '03.11.2026',
    status: 'valid',
    hash: '0x2b8e61f0c7a94d3e5b1f08a6c2d97e4b3a0f5c18',
  },
  {
    code: 'DOC-2026-0120',
    title: 'Сертифікат про проходження курсу «Роботизація для початківців»',
    ownerName: 'Шевченко Анна Сергіївна',
    issueDate: '21.10.2026',
    status: 'revoked',
    revokeDate: '28.10.2026',
    hash: '0x91d4c0a7e3f62b85d1a0c94e7f3b26d8a5e01c7f',
  },
]

export function findDocument(documentList, code) {
  for (const documentItem of documentList) {
    if (documentItem.code === code) {
      return documentItem
    }
  }
  return null
}
