import FileUpload from './FileUpload'

export default {
  title: 'Компоненти/FileUpload',
  component: FileUpload,
  args: {
    id: 'doc-file',
    label: 'Натисніть, щоб вибрати файл',
    disabled: false,
  },
}

export const Empty = {}

export const Selected = {
  args: { fileName: 'certificate_german_2026.PDF' },
}

export const Error = {
  args: { fileName: 'photo.HEIC', error: 'Формат HEIC не підтримується. Завантажте PDF, PNG або JPG' },
}

export const Disabled = {
  args: { disabled: true },
}
