const musica = document.getElementById("musica");
let tocando = false;

// Sons das teclas
const sons = {
  a: new Audio('/static/a.mp3'),
  s: new Audio('/static/s.mp3'),
  d: new Audio('/static/d.mp3'),
  f: new Audio('/static/f.mp3')
};

// Começa a música e as notas caindo quando clicar
window.addEventListener('click', () => {
  if (!tocando) {
    musica.play().then(() => {
      tocando = true;
      iniciarNotas();
      console.log("Música iniciada");
    }).catch(e => {
      console.error("Erro ao tocar música:", e);
    });
  }
}, { once: true });

// Função que cria uma nota em uma coluna aleatória
function criarNota() {
  const teclas = ['a', 's', 'd', 'f'];
  const tecla = teclas[Math.floor(Math.random() * teclas.length)];
  const coluna = document.querySelector(`.coluna[data-tecla="${tecla}"]`);
  const nota = document.createElement('div');
  nota.classList.add('nota');
  coluna.appendChild(nota);

  // Remove nota depois que animação acabar
  nota.addEventListener('animationend', () => {
    nota.remove();
  });
}

// Criar notas a cada 800ms
function iniciarNotas() {
  setInterval(criarNota, 800);
}

// Quando o usuário aperta tecla, toca o som e muda a cor da coluna
document.addEventListener('keydown', e => {
  const tecla = e.key.toLowerCase();
  if (sons[tecla]) {
    const som = sons[tecla].cloneNode();
    som.play();

    const coluna = document.querySelector(`.coluna[data-tecla="${tecla}"]`);
    if (coluna) {
      coluna.classList.add('ativa');

      setTimeout(() => {
        coluna.classList.remove('ativa');
      }, 200); // efeito dura 200ms
    }
  }
});
