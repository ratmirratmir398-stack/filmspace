const el = id => document.getElementById(id)
const form = el('registration')
const survey = el('survey')
const password = el('password')
const repeat = el('repeat-password')

function validatePasswords() {
  const value = password.value
  const valid = value.length >= 8 && /[0-9]/.test(value) && /\p{Lu}/u.test(value)
  const error = value && !valid ? 'Нужны 8 символов или больше, цифра и заглавная буква.' : ''
  const mismatch = repeat.value && value !== repeat.value ? 'Пароли не совпадают' : ''
  password.setCustomValidity(error)
  repeat.setCustomValidity(mismatch)
  el('password-error').textContent = error
  el('repeat-error').textContent = mismatch
}
password.oninput = repeat.oninput = validatePasswords
form.onreset = () => requestAnimationFrame(validatePasswords)
form.onsubmit = event => {
  event.preventDefault()
  validatePasswords()
  if (!form.reportValidity()) return
  el('result-name').textContent = el('firstname').value + ' ' + el('surname').value
  el('result-email').textContent = el('email').value
  el('result-category').textContent = el('category').selectedOptions[0].textContent
  form.reset()
  form.hidden = true
  el('success').hidden = false
  el('edit-form').focus()
}
el('edit-form').onclick = () => {
  el('success').hidden = true
  form.hidden = false
  el('surname').focus()
}
survey.onsubmit = event => {
  event.preventDefault()
  el('survey-status').textContent = 'Анкета проверена. Ответы никуда не отправлены.'
}
survey.oninput = survey.onreset = () => { el('survey-status').textContent = '' }
  
