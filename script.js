// Seleção dos elementos do DOM
const likeBtn = document.getElementById('likeBtn');
const likeCountDisplay = document.getElementById('likeCount');

// Variável para armazenar a quantidade de likes
let count = 0;

// Função executada ao clicar no botão
likeBtn.addEventListener('click', () => {
  // Incrementa o contador
  count++;

  // Atualiza o texto na tela
  likeCountDisplay.textContent = `${count} ${count === 1 ? 'Curtida' : 'Curtidas'}`;

  // Adiciona a animação de pulso e a remove logo em seguida para reutilização
  likeBtn.classList.add('pulse');
  setTimeout(() => {
    likeBtn.classList.remove('pulse');
  }, 300);
});
