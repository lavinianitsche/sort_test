let nomes = [];

function adicionarNome() {
    const nome = document.getElementById('inputNome');
    let name = nome.value.toLowerCase().trim();
    name = name.replaceAll(" ", "");
    
    if (name === "" || name.length < 3) {
        alert("nome precisa conter mais que tres caracteres");
        nome.value = "";
        
        return;
        
    } else if (nomes.includes(name)) {
        alert("esse nome ja foi cadastrado");
        return;
    } else {
        nomes.push(name);
        // alert("nome cadastrado com sucesso");
        console.log(`nome: ${name}`);
        nome.value = "";
        lista();
        nome.focus();

        return;
    }
}

function sortearNome() {

    if (nomes.length < 2) {
        alert("é necessário ao menos dois amigos para realizar o sorteio");
        return;
    }

    let sorteados = [];
    resultado = document.getElementById('txtSorteado');
    resultado.innerHTML = '';

    let nomesRestantes = [...nomes];

    nomes.forEach((nome) => {

        let sorteado = nomesRestantes.splice(Math.floor(Math.random() * nomesRestantes.length), 1)[0];
        resultado.innerHTML = sorteado;
    });

}

function lista() {
    const lista = document.getElementById("listaDeParticipantes");
    lista.innerHTML = "";

    if (nomes.length === 0) {
        lista.innerHTML = '<div style="text-align: center; color: #999;">Nenhum ingrediente cadastrado</div>';
        return;
    }
    
    nomes.forEach((nome, indice) => {
        const item = document.createElement('div');
        item.innerHTML = `<span>${indice}. ${nome}</span>`;
        lista.appendChild(item);
    })

}