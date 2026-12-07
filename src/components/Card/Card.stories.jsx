import Card from './Card'
import Button from '../Button/Button'

export default {
  title: 'Компоненти/Card',
  component: Card,
}

export const Default = {
  args: {
    title: 'Перевірка без реєстрації',
    children: <p>Завантажте файл або відскануйте QR-код. Обліковий запис не потрібен.</p>,
  },
}

export const WithFooter = {
  args: {
    title: 'Для організацій',
    children: <p>Видавайте сертифікати, які неможливо підробити, і відкликайте їх за потреби.</p>,
    footer: <Button variant="secondary" size="small">Увійти в кабінет</Button>,
  },
}

export const WithoutTitle = {
  args: {
    children: <p>Хеш документа записано в блокчейн Ethereum, зашифрована копія зберігається в IPFS.</p>,
  },
}
