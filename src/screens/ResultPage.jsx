import Header from '../components/Header/Header'
import ResultIcon from './ResultIcon'
import Card from '../components/Card/Card'
import Button from '../components/Button/Button'
import { findDocument } from '../data/documents'
import './screens.css'

/////  TEXTS FOR EACH RESULT  /////
const resultInfo = {
  valid: {
    title: 'Документ справжній',
    text: 'Файл збігається із записом у блокчейні, документ чинний.',
  },
  revoked: {
    title: 'Документ відкликано',
    text: 'Документ справжній, але організація його відкликала. Він більше не чинний.',
  },
  invalid: {
    title: 'Документ не знайдено',
    text: 'У реєстрі DocIfy немає документа з таким кодом. Перевірте код або зверніться до організації, яка видала документ.',
  },
}

function ResultPage({ code, documentList, organizationName }) {
  const documentItem = findDocument(documentList, code)

  let resultType = 'invalid'
  if (documentItem) {
    resultType = documentItem.status
  }
  const info = resultInfo[resultType]

  return (
    <>
      <Header currentPage="#/result" />

      <main className="public-main">
        <div className="narrow">
          <div className={'result-panel result-' + resultType} role="status">
            <ResultIcon type={resultType} />
            <h1>{info.title}</h1>
            <p>{info.text}</p>
          </div>

          {documentItem && (
            <Card title="Дані документа" headingLevel={2}>
              <dl className="result-details">
                <dt>Назва</dt>
                <dd>{documentItem.title}</dd>
                <dt>Власник</dt>
                <dd>{documentItem.ownerName}</dd>
                <dt>Видав</dt>
                <dd>{organizationName}</dd>
                <dt>Дата видачі</dt>
                <dd>{documentItem.issueDate}</dd>
                {documentItem.revokeDate && (
                  <>
                    <dt>Відкликано</dt>
                    <dd>{documentItem.revokeDate}</dd>
                  </>
                )}
                <dt>Код</dt>
                <dd>{documentItem.code}</dd>
                <dt>Хеш у блокчейні</dt>
                <dd>{documentItem.hash}</dd>
              </dl>
            </Card>
          )}

          {!documentItem && (
            <Card title="Що можна зробити" headingLevel={2}>
              <p>Переконайтеся, що код введено без помилок (наприклад, DOC-2026-0142), або завантажте сам файл документа.</p>
            </Card>
          )}

          <div className="result-actions">
            <Button onClick={() => { window.location.hash = '#/' }}>
              Перевірити інший документ
            </Button>
          </div>
        </div>
      </main>
    </>
  )
}

export default ResultPage
