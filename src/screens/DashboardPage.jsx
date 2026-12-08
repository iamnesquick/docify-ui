import { useState } from 'react'
import Sidebar from '../components/Sidebar/Sidebar'
import Input from '../components/Input/Input'
import Button from '../components/Button/Button'
import DocumentCard from '../components/DocumentCard/DocumentCard'
import './screens.css'

function DashboardPage({ documentList, organizationName, onRevoke }) {
  const [searchText, setSearchText] = useState('')
  const [statusMessage, setStatusMessage] = useState('')

  /////  SEARCH  /////
  const searchLower = searchText.trim().toLowerCase()
  const shownDocuments = documentList.filter((documentItem) => {
    if (!searchLower) {
      return true
    }
    return (
      documentItem.ownerName.toLowerCase().includes(searchLower) ||
      documentItem.code.toLowerCase().includes(searchLower)
    )
  })

  function handleRevoke(documentItem) {
    const confirmed = window.confirm(
      'Відкликати документ ' + documentItem.code + '? Після цього перевірка показуватиме, що він не чинний.'
    )
    if (confirmed) {
      onRevoke(documentItem.code)
      setStatusMessage('Документ ' + documentItem.code + ' відкликано. Тепер перевірка покаже його як відкликаний.')
    }
  }

  return (
    <div className="cabinet">
      <Sidebar currentPage="#/dashboard" organizationName={organizationName} />

      <main className="cabinet-main">
        <div className="page-head">
          <h1>Документи</h1>
          <Button onClick={() => { window.location.hash = '#/issue' }}>
            Видати документ
          </Button>
        </div>

        <p className="status-message" role="status">{statusMessage}</p>  

        <div className="search-box">
          <Input
            id="doc-search"
            label="Пошук за ПІБ або кодом"
            type="search"
            placeholder="Наприклад, Ковальчук"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>

        {shownDocuments.length > 0 && (
          <ul className="doc-list">
            {shownDocuments.map((documentItem) => (
              <li key={documentItem.code}>
                <DocumentCard documentItem={documentItem} onRevoke={handleRevoke} />
              </li>
            ))}
          </ul>
        )}

        {shownDocuments.length === 0 && documentList.length > 0 && (
          <p className="empty-state">
            За запитом «{searchText}» нічого не знайдено. Перевірте ПІБ або код.
          </p>
        )}

        {documentList.length === 0 && (
          <div className="empty-state">
            <p>Ви ще не видали жодного документа.</p>
            <Button onClick={() => { window.location.hash = '#/issue' }}>
              Видати перший документ
            </Button>
          </div>
        )}
      </main>
    </div>
  )
}

export default DashboardPage
