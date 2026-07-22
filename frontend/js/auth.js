/**
 * auth.js
 * Script dedicado à tela de Login.
 */

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');

  if (loginForm) {
    // Caso o usuário já esteja logado, redireciona para o dashboard
    if (localStorage.getItem('instock_user')) {
      window.location.href = 'dashboard.html';
    }

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;

      // Validação básica (simulação)
      if (email && password.length >= 4) {
        // Simular perfil: se o email contiver "admin", é admin. Caso contrário, é usuário comum.
        const perfil = email.toLowerCase().includes('admin') ? 'admin' : 'user';
        
        const userSession = {
          email: email,
          perfil: perfil,
          nome: email.split('@')[0]
        };

        // Salvar sessão simulada
        localStorage.setItem('instock_user', JSON.stringify(userSession));
        
        // Efeito visual de carregamento
        const btnSubmit = loginForm.querySelector('button[type="submit"]');
        btnSubmit.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Entrando...';
        btnSubmit.disabled = true;

        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 1000);
      } else {
        alert('Por favor, insira um e-mail válido e uma senha com no mínimo 4 caracteres.');
      }
    });
  }
});
