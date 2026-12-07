import './DocumentCard.css'
import StatusBadge from '../StatusBadge/StatusBadge'
import Button from '../Button/Button'

/////  PROPS  /////
// documentItem: { title, ownerName, issueDate, code, status }
// onRevoke:     shown only for valid documents

function DocumentCard({ documentItem, onRevoke }) {
  const canRevoke = documentItem.status === 'valid' && onRevoke

  return (
    <article className="doc-card">
      <div className="doc-card-main">
        <h3 className="doc-card-title">{documentItem.title}</h3>
        <p className="doc-card-owner">{documentItem.ownerName}</p>
        <p className="doc-card-meta">
          Код {documentItem.code}, видано {documentItem.issueDate}
        </p>
      </div>

      <div className="doc-card-side">
        <StatusBadge status={documentItem.status} />
        {canRevoke && (
          <Button variant="danger" size="small" onClick={() => onRevoke(documentItem)}>
            Відкликати
          </Button>
        )}
      </div>
    </article>
  )
}

export default DocumentCard
