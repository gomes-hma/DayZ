
function pegarDadosFormulario(event) {

  // Impede o comportamento padrão do HTML (recarregar a página).
  event.preventDefault();

  // Pega o formulário enviado.
  const formulario = event.target;

  // Captura os campos em um FormData.
  const formData = new FormData(formulario);

  // Converte os dados simples em um objeto JavaScript.
  const dados = Object.fromEntries(formData.entries());

  // Recupera todos os checkboxes selecionados.
  dados.habilidades = formData.getAll('habilidades');

  dados.equipamentos = formData.getAll('equipamentos');

  // Transforma o checkbox de confirmação em booleano.
  dados.aceitaRegras = formulario.elements.aceitaRegras.checked;

  // Exibe o objeto completo no console.
  console.log('Dados do sobrevivente:', dados);

  console.log('Nome:', dados.nome);
  console.log('E-mail:', dados.email);
  console.log('Habilidades:', dados.habilidades);

  // Mostra o objeto formatado na página.
  const resultado = document.getElementById('resultado');

  const saidaJson = document.getElementById('saidaJson');

  saidaJson.textContent = JSON.stringify(dados, null, 2);

  resultado.hidden = false;

  resultado.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}

// Seleciona o formulário pelo ID.
const formulario = document.getElementById('meuFormulario');

// Adiciona o EventListener para detectar o envio.
formulario.addEventListener('submit', pegarDadosFormulario);
