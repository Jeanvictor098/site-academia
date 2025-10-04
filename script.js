
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-contato');

  if (form) {
    form.addEventListener('submit', function(event) {
      event.preventDefault(); 

      const nome = form.nome.value.trim();
      const email = form.email.value.trim();
      const mensagem = form.mensagem.value.trim();

      if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos.');
        return;
      }

      if (!validateEmail(email)) {
        alert('Por favor, insira um email válido.');
        return;
      }

      alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);

      form.reset();
    });
  }
});

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}