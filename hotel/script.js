    function mostrarSecao(id){
        document.querySelectorAll('.secao').forEach(secao=> mostrarSecao.style.display = 'nome');
      document.getElementById(id).style.display = 'block';  
    }

    const chekinForm = document.getElementById('chekinForm');

    chekinForm.addEventListener('submit', function(e){
        e.preventDefault();
         const person = {
        nome: document.getElementById('nome').value,
        endereco: document.getElementById('endereco').value,
        cidade: document.getElementById('cidade').value,
        estado: document.getElementById('estado').value,
        telefone: document.getElementById('telefone').value
    };
    const resumo = `
    <h3>resumo do check-in</h3>
    <p>strong>nome:</strong> ${person.nome}</p>
    <p>strong>endereco:</strong> ${person.endereco}</p>
    <p>strong>cidade:</strong> ${person.cidade}</p>
    <p>strong>estado:</strong> ${person.estado}</p>
    <p>strong>telefone:</strong> ${person.telefone}</p>
    <p>check-in confirmado! Aqui esta a chave do seu quarto.</p>
    `;
    document.getElementById('checkinResumo').innerHTML = resumo;
    chekinForm.reset(); 
    
    })

   function excultarServico(){
    const servico = Number(document.getElementById("servico").value);
    const resultatdo = document.getElementById("resultadoservico");
   
   if( servico === 1){
    resultatdo.texcontent = "Frigobar sendo reabastecido..."

    setTimeout(
      () => (resultatdo.texcontent = "Frigodar reabastecido! otima hospedagem"),
      2000
    );
   } else if (servico === 2){
    resultado.texcontent = "organizado o quarto...";
    setTimeout(
      () => (resultado.texcontent = "o quarto esta pronto! bom proveito"),
      2000
    );
   }else{
    resultado.texcontent = "opcao invalida!";
   }
   }

   function fazerPedido(){
const pedido = Number(document.getElementById("cardapioSelect").value);
const resultado = document.getElementById("resultadoPedido");

const mensagens = [
  "aqui esta sua pizza!",
  "aqui esta seu humburger!",
  "aqui esta sua salada!",
  "aqui esta sua macarrao!",              
  "aqui esta a sobremesa que voce pediu!",
  ];
  if(pedido >= 1 && pedido <= 5){
    resultado.textContent = mensagens[ pedido - 1];
  } else {
    resultado.textContent = "opção invalida";
  }
   }