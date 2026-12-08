import './Card.css'

/////  PROPS  /////
// title:  optional heading of the card
// footer: optional block at the bottom (usually buttons)

function Card({ title, headingLevel = 3, children, footer }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <section className="card">
      {title && <Heading className="card-title">{title}</Heading>}
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </section>
  )
}

export default Card
