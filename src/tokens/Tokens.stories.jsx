import './TokensStory.css'

export default {
  title: 'Токени/Дизайн-токени',
}

///////////////  DATA  ////////////////

const paletteGroups = [
  {
    title: 'Primary (акцент)',
    colorList: [
      { name: 'primary', cssVar: '--color-primary', hex: '#1D4ED8' },
      { name: 'primary-hover', cssVar: '--color-primary-hover', hex: '#1E40AF' },
      { name: 'primary-active', cssVar: '--color-primary-active', hex: '#1E3A8A' },
      { name: 'primary-tint', cssVar: '--color-primary-tint', hex: '#EFF6FF' },
    ],
  },
  {
    title: 'Neutral (текст, фон, рамки)',
    colorList: [
      { name: 'text', cssVar: '--color-text', hex: '#1F2937' },
      { name: 'text-secondary', cssVar: '--color-text-secondary', hex: '#4B5563' },
      { name: 'text-muted', cssVar: '--color-text-muted', hex: '#6B7280' },
      { name: 'bg', cssVar: '--color-bg', hex: '#F9FAFB' },
      { name: 'surface', cssVar: '--color-surface', hex: '#FFFFFF' },
      { name: 'border', cssVar: '--color-border', hex: '#D1D5DB' },
      { name: 'border-input', cssVar: '--color-border-input', hex: '#6B7280' },
    ],
  },
  {
    title: 'Semantic (статуси документа)',
    colorList: [
      { name: 'success', cssVar: '--color-success', hex: '#15803D' },
      { name: 'success-bg', cssVar: '--color-success-bg', hex: '#DCFCE7' },
      { name: 'error', cssVar: '--color-error', hex: '#B91C1C' },
      { name: 'error-bg', cssVar: '--color-error-bg', hex: '#FEE2E2' },
      { name: 'warning', cssVar: '--color-warning', hex: '#B45309' },
      { name: 'warning-bg', cssVar: '--color-warning-bg', hex: '#FEF3C7' },
    ],
  },
]

const typeScale = [
  { label: 'H1, 40px', cssVar: '--text-h1', tag: 'h1', text: 'Перевірка документа' },
  { label: 'H2, 28px', cssVar: '--text-h2', tag: 'h2', text: 'Результат перевірки' },
  { label: 'H3, 20px', cssVar: '--text-h3', tag: 'h3', text: 'Дані документа' },
  { label: 'Body, 16px', cssVar: '--text-body', tag: 'p', text: 'Свідоцтво про закінчення курсу, видане 12.12.2026.' },
  { label: 'Caption, 14px', cssVar: '--text-caption', tag: 'p', text: 'Хеш записано в блокчейн, копія зберігається в IPFS.' },
]

///////////////  STORIES  ////////////////

export const Palette = {
  render: () => (
    <div className="tokens-page">
      {paletteGroups.map((group) => (
        <section className="tokens-group" key={group.title}>
          <h3>{group.title}</h3>
          <div className="swatch-list">
            {group.colorList.map((color) => (
              <div className="swatch" key={color.name}>
                <div
                  className="swatch-color"
                  style={{ background: `var(${color.cssVar})` }}
                />
                <div className="swatch-info">
                  <div className="swatch-name">{color.name}</div>
                  <div className="swatch-code">{color.hex}</div>
                  <div className="swatch-code">{color.cssVar}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
}

export const Typography = {
  render: () => (
    <div className="tokens-page">
      {typeScale.map((item) => {
        const Tag = item.tag
        return (
          <div className="type-row" key={item.label}>
            <div className="type-label">{item.label}</div>
            <Tag className="type-sample" style={{ fontSize: `var(${item.cssVar})` }}>
              {item.text}
            </Tag>
          </div>
        )
      })}
    </div>
  ),
}
