// Menu mobile
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.querySelector('nav ul.menu-principal');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      menu.classList.toggle('aberto');
    });
  }

  // Ano atual no rodapé
  document.querySelectorAll('.ano-atual').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Formulário de contato (demonstração — sem backend)
  var form = document.querySelector('#form-contato');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var aviso = document.querySelector('#form-aviso');
      if (aviso) {
        aviso.style.display = 'block';
        aviso.textContent = 'Mensagem registrada! Para envio real, conecte este formulário a um e-mail ou serviço. Entraremos em contato em breve.';
      }
      form.reset();
    });
  }
});
