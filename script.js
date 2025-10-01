// variavel - palavra que usa um espaço na memória e guarda alguma informação, um dado!
//function - define uma ação para um botão executar um trecho de código.

let formulario = document.querySelector(".fale-conosco");
let mascara = document.querySelector(".mascara-form");

function mostrarForm() {
    formulario.style.left = "50%";
    formulario.style.transform = "translateX(-50%)";
    mascara.style.visibility = "visible";
}


function enviarForm(event) {
    // Previne o envio automático do formulário
    event.preventDefault();

    // Esconde o formulário e a máscara
    document.querySelector(".fale-conosco").style.left = "-320px";
    document.querySelector(".mascara-form").style.visibility = "hidden";

    // Exibe a mensagem de sucesso
    const alertBox = document.querySelector(".alert-mensagemStatus");
    alertBox.textContent = "Formulário enviado!";
    alertBox.style.visibility = "visible";

    // Opcional: enviar o formulário manualmente se quiser
    // event.target.submit();

    // Aguarda 1 segundo, depois envia o formulário
    setTimeout(() => {
        event.target.submit();
    }, 1000); // 1000 ms = 1 segundo
}

function esconderForm() {
    formulario.style.left = "-280px";
    formulario.style.transform = "translateX(0)";
    mascara.style.visibility = "hidden";
}

