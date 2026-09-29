const btnInicio = document.getElementById("btnInicio");
const btnSobre = document.getElementById("btnSobre");
const btnContato = document.getElementById("btnContato");
const btnGaleria = document.getElementById("btnGaleria");
const btnConheca = document.getElementById("buttonbanner");
const btnDoar = document.getElementById("navbutton");
const btnlideres = document.getElementById("btnlideres");
const btnobjetivos = document.getElementById("btnobjetivos");



btnInicio.addEventListener("click", () => {

    const posicao = document.getElementById("inicio").offsetTop - 80;

    window.scrollTo({
        top: posicao,
        behavior: "smooth"
    });

});


btnSobre.addEventListener("click", () => {

    const posicao = document.getElementById("sobre").offsetTop - -620;

    window.scrollTo({
        top: posicao,
        behavior: "smooth"
    });

});

btnContato.addEventListener("click", () => {

    const posicao = document.getElementById("contatos").offsetTop - -8600;

    window.scrollTo({
        top: posicao,
        behavior: "smooth"
    });

});

btnGaleria.addEventListener("click", () => {
    const posicao = document.getElementById("galeria").offsetTop - -600;

    window.scrollTo({
        top: posicao,
        behavior: "smooth"
    });
})

btnConheca.addEventListener("click", () => {
    const posicao = document.getElementById("buttonbanner").offsetTop - -1350;

    window.scrollTo({
        top: posicao,
        behavior: "smooth"
    });
})

btnDoar.addEventListener("click", () => {
    const posicao = document.getElementById("navbutton").offsetTop - -8100;

    window.scrollTo({
        top: posicao,
        behavior: "smooth"
    });
})