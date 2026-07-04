
const projetos = document.querySelector('.projetos');

const gradientes = ['projeto-1', 'projeto-2', 'projeto-3'];

const usuarioGitHub = 'Joshua-Renne';


const carregarProjetos = async () => {
    projetos.innerHTML = '<p>Carregando projetos...</p>';
    try{const resposta = await fetch(`https://api.github.com/users/${usuarioGitHub}/repos?sort=update&per_page=6`);
        const repos = await resposta.json();
        if (!resposta.ok) {
            throw new Error ('Erro ao buscar repositórios' + resposta.status);
        }

        const html = repos.map((repo, index) => {
            const gradiente = gradientes[index %3];
            return `
            <article>
                <div class="projeto-imagem ${gradiente}"></div>
                <h3>${repo.name}</h3>
                <p>${repo.description || 'Sem descrição'}</p>
                <a href="${repo.html_url}" target="_blank">Ver no GitHub</a>
            </article>
            `;
        });
        projetos.innerHTML = html.join('');
    } catch (error){
        console.error('Não foi possível carregar os projetos', error);
    }
}

carregarProjetos();