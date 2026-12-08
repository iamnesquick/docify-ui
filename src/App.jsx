import { useEffect, useRef, useState } from 'react'
import HomePage from './screens/HomePage'
import ResultPage from './screens/ResultPage'
import LoginPage from './screens/LoginPage'
import DashboardPage from './screens/DashboardPage'
import IssuePage from './screens/IssuePage'
import { organizationName, startDocuments } from './data/documents'

/////  SIMPLE HASH ROUTER  /////
// #/  #/how  #/result/DOC-2026-0142  #/login  #/dashboard  #/issue

// prototype only: the real hash is SHA-256 of the file, calculated on the backend
function makeFakeHash() {
  const hexSymbols = '0123456789abcdef'
  let hash = '0x'
  for (let i = 0; i < 40; i++) {
    hash += hexSymbols[Math.floor(Math.random() * 16)]
  }
  return hash
}

function getHash() {
  return window.location.hash || '#/'
}

function getPageTitle(page) {
  if (page.startsWith('#/result/')) {
    return 'Результат перевірки - DocIfy'
  }
  if (page === '#/login') {
    return 'Вхід для організацій - DocIfy'
  }
  if (page === '#/dashboard') {
    return 'Документи - DocIfy'
  }
  if (page === '#/issue') {
    return 'Видати документ - DocIfy'
  }
  return 'Перевірка документа - DocIfy'
}

function App() {
  const [currentPage, setCurrentPage] = useState(getHash())
  const [documentList, setDocumentList] = useState(startDocuments)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const isFirstLoad = useRef(true)

  useEffect(() => {
    function handleHashChange() {
      setCurrentPage(getHash())
      if (getHash() === '#/login') {
        setIsLoggedIn(false)
      }
      if (getHash() !== '#/how') {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

    // title of the tab and focus on the new heading after every page change
  useEffect(() => {
    document.title = getPageTitle(currentPage)

    if (isFirstLoad.current) {
      isFirstLoad.current = false
      return
    }
    if (currentPage === '#/how') {
      return
    }
    const heading = document.querySelector('h1')
    if (heading) {
      heading.setAttribute('tabindex', '-1')
      heading.focus({ preventScroll: true })
    }
  }, [currentPage])

    // the cabinet is closed until the user logs in (prototype: any email works)
  const needsLogin = !isLoggedIn && (currentPage === '#/dashboard' || currentPage === '#/issue')

  useEffect(() => {
    if (needsLogin) {
      window.location.hash = '#/login'
    }
  }, [needsLogin])

  /////  DOCUMENT ACTIONS  /////
  const nextCode = 'DOC-2026-' + String(143 + documentList.length - startDocuments.length).padStart(4, '0')

  function issueDocument(newDocument) {
    const today = new Date().toLocaleDateString('uk-UA')
    const documentItem = {
      code: nextCode,
      title: newDocument.title,
      ownerName: newDocument.ownerName,
      issueDate: today,
      status: 'valid',
      hash: makeFakeHash(),
    }
    setDocumentList([documentItem, ...documentList])
  }

  function revokeDocument(code) {
    const today = new Date().toLocaleDateString('uk-UA')
    const updatedList = documentList.map((documentItem) => {
      if (documentItem.code === code) {
        return { ...documentItem, status: 'revoked', revokeDate: today }
      }
      return documentItem
    })
    setDocumentList(updatedList)
  }

  /////  PAGES  /////
  if (currentPage.startsWith('#/result/')) {
    const code = currentPage.replace('#/result/', '')
    return <ResultPage code={code} documentList={documentList} organizationName={organizationName} />
  }

  if (currentPage === '#/login' || needsLogin) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />
  }

  if (currentPage === '#/dashboard') {
    return (
      <DashboardPage
        documentList={documentList}
        organizationName={organizationName}
        onRevoke={revokeDocument}
      />
    )
  }

  if (currentPage === '#/issue') {
    return <IssuePage organizationName={organizationName} nextCode={nextCode} onIssue={issueDocument} />
  }

  return <HomePage currentPage={currentPage} />
}

export default App
