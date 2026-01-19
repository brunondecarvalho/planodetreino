const dias = ['seg','ter','qua','qui','sex'];

let contador = parseInt(localStorage.getItem('contadorTreinos')) || 0;
let contadorBulgaro = parseInt(localStorage.getItem('contadorBulgaro')) || 0;

document.getElementById('contadorTreinos').innerText = contador;
document.getElementById('contadorBulgaro').innerText = contadorBulgaro;

function mostrarTreino(dia) {
  document.querySelectorAll('.treino').forEach(t => t.style.display = 'none');
  document.querySelectorAll('.dias button').forEach(b => b.classList.remove('ativo'));

  document.getElementById(dia).style.display = 'block';
  document.querySelectorAll('.dias button')[dias.indexOf(dia)].classList.add('ativo');
}

function toggleCheck(el) {
  const jaMarcado = el.classList.contains('checked');
  el.classList.toggle('checked');

  if (!jaMarcado && el.classList.contains('bulgaro')) {
    contadorBulgaro++;
    localStorage.setItem('contadorBulgaro', contadorBulgaro);
    document.getElementById('contadorBulgaro').innerText = contadorBulgaro;
    festaBulgaro();
  }

  verificarTreinoCompleto(el.closest('.treino'));
  salvarChecks();
}

function verificarTreinoCompleto(treino) {
  const total = treino.querySelectorAll('li').length;
  const feitos = treino.querySelectorAll('li.checked').length;

  if (total === feitos) {
    contador++;
    localStorage.setItem('contadorTreinos', contador);
    document.getElementById('contadorTreinos').innerText = contador;
  }
}

function salvarChecks() {
  const dados = [];
  document.querySelectorAll('.treino li.checked').forEach(li => dados.push(li.innerText));
  localStorage.setItem('checks', JSON.stringify(dados));
}

function carregarChecks() {
  const dados = JSON.parse(localStorage.getItem('checks')) || [];
  document.querySelectorAll('.treino li').forEach(li => {
    if (dados.includes(li.innerText)) li.classList.add('checked');
  });
}

function filtrarExercicios() {
  const filtro = document.getElementById('filtro').value.toLowerCase();
  document.querySelectorAll('.treino li').forEach(li => {
    li.style.display = li.innerText.toLowerCase().includes(filtro) ? 'flex' : 'none';
  });
}

function togglePrincesa() {
  document.body.classList.toggle('princesa');
  localStorage.setItem('princesa', document.body.classList.contains('princesa'));
}

/* 🎉 FESTA */
function festaBulgaro() {
  const area = document.getElementById('confete');
  area.innerHTML = '';

  for (let i = 0; i < 40; i++) {
    const c = document.createElement('div');
    c.classList.add('confete');
    c.style.left = Math.random() * 100 + '%';
    c.style.background = ['#ff4f9a','#ff9ac7','#ffd1e8'][Math.floor(Math.random()*3)];
    c.style.animationDuration = (2 + Math.random()) + 's';
    area.appendChild(c);
  }

  setTimeout(() => area.innerHTML = '', 3000);
}

window.onload = () => {
  mostrarTreino('seg');
  carregarChecks();
  if (localStorage.getItem('princesa') === 'true') {
    document.body.classList.add('princesa');
  }
};
