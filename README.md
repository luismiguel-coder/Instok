# Protótipo Front-end Instock

Este projeto é um protótipo funcional e estático do sistema de gestão de estoque **Instock**, criado para validar a experiência do usuário (UX), navegação e responsividade.

## Tecnologias Utilizadas
- HTML5
- CSS3 (Variáveis customizadas e design premium)
- JavaScript Vanilla (Mocks, manipulação DOM)
- Bootstrap 5 (CDN)

## Como visualizar
1. Abra o arquivo `frontend/index.html` em qualquer navegador moderno.
2. A aplicação fará uma simulação de login, onde qualquer e-mail e senha formatados corretamente permitirão o acesso (simulando autenticação via mock).

## Decisões de Design
- **Paleta de Cores e Tipografia**: Escolhemos uma estética moderna usando fontes sem serifa (Inter) e um esquema de cores azuis vibrantes para inspirar confiança e tecnologia, mantendo bom contraste.
- **Microinterações**: Efeitos de hover e sombras suaves em botões e cards para feedback tátil.
- **Componentização com Bootstrap**: Utilização de Cards, Modais, e sistema de Grid do Bootstrap para construir telas rápidas e altamente responsivas.
- **Simulação com `localStorage`**: Usado para manter o estado de usuário logado (Perfil "Admin" por padrão) e testar a navegação.

## Próximos Passos
- Integração com Back-end Node.js e banco de dados MySQL para substituir a camada de mocks em JavaScript.
