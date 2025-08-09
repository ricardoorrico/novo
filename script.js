// Selecionando os elementos do HTML que vamos manipular
const pokemonName = document.querySelector('.pokemon_name');
const pokemonNumber = document.querySelector('.pokemon_number');
const pokemonImage = document.querySelector('.pokemon_image');

const form = document.querySelector('.form');
const input = document.querySelector('.input_search');
const buttonPrev = document.querySelector('.btn-prev');
const buttonNext = document.querySelector('.btn-next');

let searchPokemon = 1; // Pokémon que será exibido ao carregar a página

// Função para fazer a requisição (fetch) à API
const fetchPokemon = async (pokemon) => {
    // Monta a URL da API com o nome/número do pokémon
    const APIResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
    
    // Se a resposta da API for OK (status 200), extrai os dados
    if (APIResponse.status === 200) {
        const data = await APIResponse.json();
        return data;
    }
    // Se não encontrar, retorna nulo (para podermos tratar o erro)
    return null; 
}

// Função para renderizar (exibir) os dados do Pokémon na tela
const renderPokemon = async (pokemon) => {
    pokemonName.innerHTML = 'Carregando...';
    pokemonNumber.innerHTML = '';

    const data = await fetchPokemon(pokemon);

    if (data) {
        pokemonImage.style.display = 'block';
        pokemonName.innerHTML = data.name;
        pokemonNumber.innerHTML = data.id;
        // A imagem que usaremos é a artwork oficial do Pokémon
        pokemonImage.src = data['sprites']['other']['official-artwork']['front_default'];
        input.value = ''; // Limpa o campo de busca
        searchPokemon = data.id; // Atualiza o ID do pokemon atual
    } else {
        pokemonImage.style.display = 'none'; // Esconde a imagem se não encontrar
        pokemonName.innerHTML = 'Não encontrado :c';
        pokemonNumber.innerHTML = '';
    }
}

// Evento de envio do formulário (quando o usuário digita e pressiona Enter)
form.addEventListener('submit', (event) => {
    event.preventDefault(); // Impede o comportamento padrão de recarregar a página
    // Busca o pokémon com o valor digitado no input (convertido para minúsculas)
    renderPokemon(input.value.toLowerCase());
});

// Eventos dos botões de Próximo e Anterior
buttonPrev.addEventListener('click', () => {
    if (searchPokemon > 1) { // Só permite voltar se não for o primeiro Pokémon
        searchPokemon -= 1;
        renderPokemon(searchPokemon);
    }
});

buttonNext.addEventListener('click', () => {
    searchPokemon += 1;
    renderPokemon(searchPokemon);
});

// Inicia a página exibindo o primeiro Pokémon (Bulbasaur)
renderPokemon(searchPokemon);