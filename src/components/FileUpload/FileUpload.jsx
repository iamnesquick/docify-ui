import './FileUpload.css'

/////  PROPS  /////
// fileName: name of the selected file (empty = nothing selected yet)
// error:    message when the file can't be used
// onSelect: gets the chosen File object

function FileUpload({ id, label, fileName, error, disabled = false, onSelect }) {
  const messageId = id + '-message'

  let boxClass = 'upload-box'
  if (fileName) {
    boxClass += ' upload-box-selected'
  }
  if (error) {
    boxClass += ' upload-box-error'
  }

  function handleChange(e) {
    const file = e.target.files[0]
    if (file && onSelect) {
      onSelect(file)
    }
  }

  function getExtension(name) {
    const parts = name.split('.')
    return parts.length > 1 ? parts[parts.length - 1].toUpperCase() : ''
  }

  return (
    <div className="upload">
      <label className={boxClass} htmlFor={id}>
        <span className="upload-title">
          {fileName ? fileName : label}
          {fileName && <strong className="upload-ext">{getExtension(fileName)}</strong>}
        </span>
        <span className="upload-hint">
          {fileName ? 'Натисніть, щоб вибрати інший файл' : 'PDF, PNG або JPG, до 10 МБ'}
        </span>
      </label>

      <input
        id={id}
        className="upload-input"
        type="file"
        accept=".pdf,.png,.jpg,.jpeg"
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? messageId : undefined}
        onChange={handleChange}
      />

      {error && (
        <p className="upload-error" id={messageId}>
          {error}
          <span aria-hidden="true">!</span>
        </p>
      )}
    </div>
  )
}

export default FileUpload
