const el=id=>document.getElementById(id)
const form=el('registration'),survey=el('survey')
el('register-button').onclick=()=>form.requestSubmit()
el('repeat-password').oninput=el('password').oninput=()=>el('repeat-password').setCustomValidity('')
form.onsubmit=e=>{
 e.preventDefault()
 if(el('password').value!==el('repeat-password').value){
 el('repeat-password').setCustomValidity('Пароли не совпадают')
 form.reportValidity();return}
 el('result-name').textContent=el('firstname').value+' '+el('surname').value
 el('result-email').textContent=el('email').value
 el('result-category').textContent=el('category').selectedOptions[0].textContent
 form.reset();form.hidden=true;el('success').hidden=false;el('success').scrollIntoView()
}
form.onreset=()=>el('repeat-password').setCustomValidity('')
el('survey-button').onclick=()=>survey.requestSubmit()
survey.onsubmit=e=>{e.preventDefault();survey.replaceChildren('Анкета проверена. Ответы остались на этом устройстве.')}
