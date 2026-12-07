import './Card.css'

/////  PROPS  /////
// title:  optional heading of the card
// footer: optional block at the bottom (usually buttons)

function Card({ title, children, footer }) {
  return (
    <section className="card">
      {title && <h3 className="card-title">{title}</h3>}
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </section>
  )
}

export default Card
