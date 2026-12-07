import Sidebar from './Sidebar'

export default {
  title: 'Навігація/Sidebar',
  component: Sidebar,
  parameters: { layout: 'fullscreen' },
  args: { organizationName: 'Навчальний центр «Перспектива»' },
}

export const DocumentsActive = {
  args: { currentPage: '#/dashboard' },
}

export const IssueActive = {
  args: { currentPage: '#/issue' },
}
