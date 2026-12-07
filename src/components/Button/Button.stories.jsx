import Button from './Button'

export default {
  title: 'Компоненти/Button',
  component: Button,
  args: {
    children: 'Перевірити документ',
    variant: 'primary',
    size: 'medium',
    disabled: false,
    loading: false,
    fullWidth: false,
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'danger'] },
    size: { control: 'select', options: ['medium', 'small'] },
  },
}

// hover, active and focus are CSS states:
// check them by hovering, clicking and pressing Tab in the story

export const Primary = {}

export const Secondary = {
  args: { variant: 'secondary', children: 'Як це працює?' },
}

export const Danger = {
  args: { variant: 'danger', children: 'Відкликати документ' },
}

export const Small = {
  args: { size: 'small', children: 'Відкрити' },
}

export const Disabled = {
  args: { disabled: true },
}

export const Loading = {
  args: { loading: true },
}

export const FullWidth = {
  args: { fullWidth: true, children: 'Увійти' },
}

export const AllVariants = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
      <Button>Видати документ</Button>
      <Button variant="secondary">Скасувати</Button>
      <Button variant="danger">Відкликати</Button>
      <Button disabled>Недоступно</Button>
      <Button loading>Завантаження</Button>
    </div>
  ),
}
