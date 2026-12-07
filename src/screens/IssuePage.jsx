import { useState } from 'react'
import Sidebar from '../components/Sidebar/Sidebar'
import ResultIcon from './ResultIcon'
import Input from '../components/Input/Input'
import FileUpload from '../components/FileUpload/FileUpload'
import Button from '../components/Button/Button'
import Card from '../components/Card/Card'
import './screens.css'

function IssuePage({ organizationName, nextCode, onIssue }) {
  const [docTitle, setDocTitle] = useState('')
  const [ownerName, setOwnerName] = useState('')
  const [ownerEmail, setOwnerEmail] = useState('')
  const [fileName, setFileName] = useState('')
  const [errorList, setErrorList] = useState({})
  const [loading, setLoading] = useState(false)
  const [issuedCode, setIssuedCode] = useState('')

  /////  VALIDATION  /////
  function validate() {
    const newErrors = {}
    if (!docTitle.trim()) {
      newErrors.docTitle = 'Вкажіть назву документа'
    }
    if (!ownerName.trim()) {
      newErrors.ownerName = 'Вкажіть ПІБ власника'
    }
    if (!ownerEmail.includes('@')) {
      newErrors.ownerEmail = 'Введіть пошту у форматі example@email.com'
    }
    if (!fileName) {
      newErrors.file = 'Завантажте файл документа'
    }
    return newErrors
  }

  function handleSubmit(e) {
    e.preventDefault()

    const newErrors = validate()
    setErrorList(newErrors)
    if (Object.keys(newErrors).length > 0) {
      return
    }

    setLoading(true)
    setTimeout(() => {
      onIssue({ title: docTitle, ownerName: ownerName })
      setIssuedCode(nextCode)
      setLoading(false)
    }, 1200)
  }

  function resetForm() {
    setDocTitle('')
    setOwnerName('')
    setOwnerEmail('')
    setFileName('')
    setErrorList({})
    setIssuedCode('')
  }

  return (
    <div className="cabinet">
      <Sidebar currentPage="#/issue" organizationName={organizationName} />

      <main className="cabinet-main">
        <div className="page-head">
          <h1>Видати документ</h1>
        </div>

        <div className="narrow">
          {issuedCode && (
            <>
              <div className="result-panel result-valid" role="status">
                <ResultIcon type="valid" />
                <h2>Документ видано</h2>
                <p>Код {issuedCode}. Хеш записано в блокчейн, власник отримає лист з посиланням.</p>
              </div>
              <div className="result-actions">
                <Button onClick={resetForm}>Видати ще один</Button>
                <Button variant="secondary" onClick={() => { window.location.hash = '#/dashboard' }}>
                  До списку документів
                </Button>
              </div>
            </>
          )}

          {!issuedCode && (
            <Card>
              <form className="form" onSubmit={handleSubmit} noValidate>
                <Input
                  id="issue-title"
                  label="Назва документа"
                  placeholder="Сертифікат про проходження курсу «...»"
                  value={docTitle}
                  error={errorList.docTitle}
                  required
                  onChange={(e) => setDocTitle(e.target.value)}
                />
                <Input
                  id="issue-owner"
                  label="ПІБ власника"
                  placeholder="Прізвище Ім'я По-батькові"
                  value={ownerName}
                  error={errorList.ownerName}
                  required
                  onChange={(e) => setOwnerName(e.target.value)}
                />
                <Input
                  id="issue-email"
                  label="Пошта власника"
                  type="email"
                  hint="Сюди прийде посилання на документ"
                  value={ownerEmail}
                  error={errorList.ownerEmail}
                  required
                  onChange={(e) => setOwnerEmail(e.target.value)}
                />
                <FileUpload
                  id="issue-file"
                  label="Завантажте файл документа"
                  fileName={fileName}
                  error={errorList.file}
                  onSelect={(file) => setFileName(file.name)}
                />
                <div className="result-actions">
                  <Button type="submit" loading={loading}>Видати документ</Button>
                  <Button variant="secondary" onClick={() => { window.location.hash = '#/dashboard' }}>
                    Скасувати
                  </Button>
                </div>
              </form>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}

export default IssuePage
