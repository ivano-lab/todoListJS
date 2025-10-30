const inputTarefa = document.querySelector('.nova-tarefa');
const add = document.querySelector('.add');
const tarefas = document.querySelector('.tarefas');

function criaLi() {
  const li = document.createElement('li');
  return li;
}

function criaTarefa(textInput) {
  const li = criaLi();
  li.innerText = textInput;
  tarefas.appendChild(li);
  limpaInput();
  criaBotaoApagar(li);
  salvarTarefas();
}

function limpaInput() {
  inputTarefa.value = '';
  inputTarefa.focus();
}

function criaBotaoApagar(li) {
  li.innerText += ' ';
  const botaoApagar = document.createElement('button');
  botaoApagar.innerText = 'X';
  //botaoApagar.classList.add('apagar');
  botaoApagar.setAttribute('class', 'apagar');
  li.appendChild(botaoApagar);
}

inputTarefa.addEventListener('keypress', function(e){
  if (e.keyCode === 13) {
    if (!inputTarefa.value) return;
    criaTarefa(inputTarefa.value);
  }
});

add.addEventListener('click', function(e){
  if (!inputTarefa.value) return;
  criaTarefa(inputTarefa.value);
}); 

document.addEventListener('click', function(e) {
  const el = e.target;

  if (el.classList.contains('apagar')) {
    el.parentElement.remove();
    salvarTarefas();
  }
});

function salvarTarefas() {
  const liTarefas = tarefas.querySelectorAll('li');
  const listTarefas = [];

  for (let tarefa of liTarefas) {
    let tarefaTexto = tarefa.innerText;
    tarefaTexto = tarefaTexto.replace('X', '').trim();
    listTarefas.push(tarefaTexto);
  }

  const tarefasJSON = JSON.stringify(listTarefas);
  localStorage.setItem('tarefas', tarefasJSON);
}

function adicionarTarefasSalvas() {
  const tarefas = localStorage.getItem('tarefas');
  const listTarefas = JSON.parse(tarefas);

  for(let tarefa of listTarefas) {
    criaTarefa(tarefa);
  }
}

adicionarTarefasSalvas();