import Header from './Header'

export default {
  title: 'Навігація/Header',
  component: Header,
  parameters: { layout: 'fullscreen' },
}

export const Desktop = {
  args: { currentPage: '#/' },
}

export const ActiveHowItWorks = {
  args: { currentPage: '#/how' },
}

// mobile: links are hidden behind the "Меню" button
export const Mobile = {
  args: { currentPage: '#/' },
  globals: { viewport: { value: 'mobile1', isRotated: false } },
}
