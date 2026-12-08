import { useState } from 'react'
import Header from '../components/Header/Header'
import Input from '../components/Input/Input'
import Button from '../components/Button/Button'
import './screens.css'

function LoginPage({ onLogin = () => {} }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()

    let hasError = false

    if (!email.includes('@')) {
      setEmailError('Введіть пошту у форматі example@company.ua')
      hasError = true
    } else {
      setEmailError('')
    }

    if (password.length < 6) {
      setPasswordError('Пароль має містити щонайменше 6 символів')
      hasError = true
    } else {
      setPasswordError('')
    }

    if (hasError) {
      return
    }

    setLoading(true)
    setTimeout(() => {
      onLogin()
      window.location.hash = '#/dashboard'
    }, 800)
  }

  return (
    <>
      <Header currentPage="#/login" />

      <main className="public-main">
        <div className="login-box">
          <h1>Вхід для організацій</h1>
          <p className="login-hint">
            Кабінет для видачі та відкликання документів.
            У прототипі підійде будь-яка пошта і пароль від 6 символів.
          </p>

          <form className="form" onSubmit={handleSubmit} noValidate>
            <Input
              id="login-email"
              label="Робоча пошта"
              type="email"
              placeholder="example@company.ua"
              value={email}
              error={emailError}
              required
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              id="login-password"
              label="Пароль"
              type="password"
              value={password}
              error={passwordError}
              required
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button type="submit" fullWidth loading={loading}>
              Увійти
            </Button>
          </form>
        </div>
      </main>
    </>
  )
}

export default LoginPage
