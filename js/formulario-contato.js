const botaoMensagem = document. querySelector('.btn-mensagem');
const formularioContato = document.querySelector( '.formulario-contato');
const inputName = document.querySelector('.input-name');
const inputEmail = document.querySelector('.input-email');
const inputMensagem = document.querySelector('.input-mensagem');
const feedback = document.querySelector('.feedback');

botaoMensagem.addEventListener('click', () => {
formularioContato.classList.toggle('escondido');
if (formularioContato.classList.contains('escondido')){
    botaoMensagem.textContent = 'Enviar mensagem';}
else {
    botaoMensagem.textContent = 'Cancelar mensagem';
}
});

formularioContato.addEventListener('submit', (event) => {
    event.preventDefault();
    const name=inputName.value;
    const email=inputEmail.value;
    const mensagem=inputMensagem.value;

    feedback.innerHTML=`<div class="feedback-sucesso">
      <span>Mensagem enviada com sucesso, ${name}!</span>

      <button class="fechar-feedback">
        ×
      </button>
    </div>`;

    const botaoFecharFeedback =document.querySelector('.fechar-feedback');
botaoFecharFeedback.addEventListener('click', () => {
    feedback.innerHTML='';
})
    formularioContato.reset();

});