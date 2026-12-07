import { useEffect, useState } from 'react'
import Header from '../components/Header/Header'
import FileUpload from '../components/FileUpload/FileUpload'
import Input from '../components/Input/Input'
import Button from '../components/Button/Button'
import Card from '../components/Card/Card'
import './screens.css'

const CODE_PATTERN = /^DOC-\d{4}-\d{4}$/
const ALLOWED_EXTENSIONS = ['pdf', 'png', 'jpg', 'jpeg']
const MAX_FILE_SIZE = 10 * 1024 * 1024  // 10 мб

function HomePage({ currentPage = '#/' }) {
  const [fileName, setFileName] = useState('')
  const [fileError, setFileError] = useState('')
  const [docCode, setDocCode] = useState('')
  const [formError, setFormError] = useState('')
  const [codeError, setCodeError] = useState('')
  const [loading, setLoading] = useState(false)

  /////  SCROLL TO "HOW IT WORKS"  /////
  useEffect(() => {
    if (currentPage === '#/how') {
      const howSection = document.getElementById('how')
      if (howSection) {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        howSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
      }
    }
  }, [currentPage])

  /////  HANDLERS  /////
  function handleFileSelect(file) {
    const extension = file.name.split('.').pop().toLowerCase()

    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      setFileName(file.name)
      setFileError('Формат ' + extension.toUpperCase() + ' не підтримується. Завантажте PDF, PNG або JPG')
      return
    }
    if (file.size > MAX_FILE_SIZE) {
      setFileName(file.name)
      setFileError('Файл завеликий. Максимум 10 МБ')
      return
    }

    setFileName(file.name)
    setFileError('')
    setFormError('')
  }

  function handleCodeChange(e) {
    setDocCode(e.target.value.toUpperCase())
    setCodeError('')
    setFormError('')
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (fileError && !docCode) {
      return
    }

    if (!fileName && !docCode) {
      setFormError('Завантажте файл документа або введіть його код')
      return
    }

    if (docCode && !CODE_PATTERN.test(docCode)) {
      setCodeError('Код має формат DOC-рік-номер, наприклад DOC-2026-0142')
      return
    }

    // prototype: a file is always "found" as the first test document.
    const resultCode = docCode ? docCode : 'DOC-2026-0142'

    setLoading(true)
    setTimeout(() => {
      window.location.hash = '#/result/' + resultCode
    }, 800)
  }

  return (
    <>
      <Header currentPage={currentPage} />

      <main className="public-main">
        <div className="home-hero">
          <div>
            <h1>Перевірте, чи справжній документ</h1>
            <p className="page-lead">
              Сертифікати й свідоцтва, видані через DocIfy, записані в блокчейн.
              Підробку видно за кілька секунд, реєстрація не потрібна.
            </p>
            <ul className="home-facts">
              <li>Перевірка за файлом, кодом чи QR-кодом з документа</li>
              <li>Видно, хто видав документ і чи його не було відкликано</li>
              <li>Файл не зберігається, ми порівнюємо лише його відбиток</li>
            </ul>
          </div>

          <form className="home-verify form" onSubmit={handleSubmit} noValidate>
            <h2>Перевірка документа</h2>

            <FileUpload
              id="doc-file"
              label="Натисніть, щоб вибрати файл"
              fileName={fileName}
              error={fileError}
              onSelect={handleFileSelect}
            />

            <p className="home-divider">або</p>

            <Input
              id="doc-code"
              label="Код документа"
              placeholder="DOC-2026-0142"
              hint="Код надруковано під QR-кодом на документі"
              value={docCode}
              error={codeError}
              onChange={handleCodeChange}
            />

            {formError && <p className="form-error" role="alert">{formError}</p>}

            <Button type="submit" fullWidth loading={loading}>
              Перевірити документ
            </Button>
          </form>
        </div>

        <section className="home-section" id="how" aria-labelledby="how-title">
          <h2 id="how-title">Як це працює?</h2>
          <ol className="home-steps">
            <li>
              <Card title="Організація видає документ">
                <p>Навчальний центр завантажує сертифікат у кабінет DocIfy.</p>
              </Card>
            </li>
            <li>
              <Card title="Відбиток іде в блокчейн">
                <p>Хеш файлу записується в Ethereum, зашифрована копія зберігається в IPFS (децентралізований протокол для зберігання та обміну файлами).</p>
              </Card>
            </li>
            <li>
              <Card title="Будь-хто перевіряє">
                <p>Роботодавець завантажує файл, і DocIfy порівнює його з записом у блокчейні.</p>
              </Card>
            </li>
          </ol>
        </section>

        <section className="home-org">
          <Card
            title="Видаєте сертифікати?"
            footer={
              <Button variant="secondary" onClick={() => { window.location.hash = '#/login' }}>
                Увійти в кабінет організації
              </Button>
            }
          >
            <p>Видавайте документи, які неможливо підробити. Відкликайте їх, якщо щось пішло не так.</p>
          </Card>
        </section>
      </main>
    </>
  )
}

export default HomePage
