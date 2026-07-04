
const botaoMenu = document.querySelector("#menu-toggle");
const menu = document.querySelector("#main-menu");

botaoMenu.addEventListener("click", () => {

    menu.classList.toggle("ativo");

});

const botaoTema = document.querySelector("#tema-btn");

botaoTema.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        botaoTema.textContent = "☀️ Tema Claro";
    }else{
        botaoTema.textContent = "🌙 Tema Escuro";
    }

});
