let cardContaniner = document.querySelector(".card-container");
let searchInput = document.querySelector(".search-container input");
let dados=[];

async function iniciarBusca(){
    // Se os dados ainda não foram carregados, busca do JSON.
    if (dados.length === 0) {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    }

    let termoBusca = searchInput.value.toLowerCase();

    let dadosFiltrados = dados.filter(dado => {
        return dado.nome.toLowerCase().includes(termoBusca) || 
               dado.descrição.toLowerCase().includes(termoBusca);
    });

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados){
    cardContaniner.innerHTML = ""; // Limpa os cards existentes
    for (let dado of dados){
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <div class="card-header">
            <img src="${dado.imagem}" alt="Logo ${dado.nome}" class="lang-logo">
            <h2>${dado.nome}</h2>
        </div>
        <p>${dado.ano}</p>
        <p>${dado.descrição}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `
        cardContaniner.appendChild(article); 
    }
}