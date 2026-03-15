let cardContainer = document.querySelector(".card-container");
let dados = [];
// Adiciona um seletor para o campo de busca que deve existir no seu HTML
let searchInput = document.querySelector("#search-input");
// Adiciona um seletor para o botão de busca
let searchButton = document.querySelector("#botao-busca");

async function iniciarBusca() {
    try {
        let resposta = await fetch("data.json");
        dados = await resposta.json();

        // Limpa os cards ao carregar a página para começar com a lista vazia.
        renderizarCards([]);

        // Função que executa a lógica de busca
        const executarBusca = () => {
            const termoBusca = searchInput.value.toLowerCase().trim();

            // Se o termo de busca for vazio, limpa a lista e não faz mais nada.
            if (!termoBusca) {
                renderizarCards([]);
                return;
            }

            // Filtra os dados com base no termo de busca
            const dadosFiltrados = dados.filter(dado => {
                // Verifica se o nome do jogo ou sua descrição incluem o termo pesquisado
                return dado.nome.toLowerCase().includes(termoBusca) ||
                       dado.descricao.toLowerCase().includes(termoBusca) ||
                       (Array.isArray(dado.generos) ? dado.generos.join(', ').toLowerCase().includes(termoBusca) : dado.generos.toLowerCase().includes(termoBusca));
            });

            renderizarCards(dadosFiltrados);
        };

        // Adiciona um evento de clique ao botão de busca
        searchButton.addEventListener("click", executarBusca);

        // Adiciona um evento para buscar ao pressionar "Enter" no campo de input
        searchInput.addEventListener("keyup", (event) => {
            if (event.key === "Enter") {
                executarBusca();
            }
        });
    } catch (error) {
        console.error("Erro ao carregar os dados dos jogos:", error);
    }
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa o container antes de adicionar os novos cards
    for (let dado of dados){
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <div class="card-info">
            <h2>${dado.nome}</h2>
            <p>${dado.ano || dado.data_criacao}</p>
            <p>${dado.descricao}</p>
            <p><strong>Gêneros:</strong> ${Array.isArray(dado.generos) ? dado.generos.join(', ') : dado.generos}</p>
            <p><strong>Plataformas:</strong> ${Array.isArray(dado.plataformas) ? dado.plataformas.join(', ') : dado.plataformas}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a>
        </div>
        `;
        cardContainer.appendChild(article);
    
    }
}

// Inicia todo o processo chamando a função principal
iniciarBusca();