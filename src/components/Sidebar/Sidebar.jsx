import './Sidebar.css'

/////  PROPS  /////
// currentPage:      hash of the open page, gets aria-current
// organizationName: shown at the top so the user sees whose cabinet it is

const linkList = [
  { href: '#/dashboard', text: 'Документи' },
  { href: '#/issue', text: 'Видати документ' },
  { href: '#/', text: 'Перевірити документ' },
]

function Sidebar({ currentPage = '#/dashboard', organizationName }) {
  return (
    <aside className="sidebar">
      <a className="sidebar-logo" href="#/dashboard">DocIfy</a>
      <div className="sidebar-org">
        <span className="sidebar-avatar" aria-hidden="true">
          {organizationName.charAt(0)}
        </span>
        <span className="sidebar-org-name">{organizationName}</span>
      </div>

      <nav aria-label="Кабінет організації">
        <ul className="sidebar-list">
          {linkList.map((link) => (
            <li key={link.href}>
              <a
                className="sidebar-link"
                href={link.href}
                aria-current={currentPage === link.href ? 'page' : undefined}
              >
                {link.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <a className="sidebar-link sidebar-logout" href="#/login">Вийти</a>
    </aside>
  )
}

export default Sidebar
