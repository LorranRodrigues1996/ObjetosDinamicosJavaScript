// alert("Encontrou o arquivo")
function enviarDados(){

    //aqui é onde eu estou implementando um objeto para pegar os dados digitados pelo usuário e salbar no banco
    const dados = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        senha: document.getElementById("senha").value,
        cargo: document.getElementById("cargo").value,
    }
    
    console.log(dados)
    fetch("http://localhost:3000/api/insereusuario", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    }).then((res) => res.json())
    .then((values) => {
        console.log("Resposta do servidor:", values);
        alert("Usuário inserido com sucesso!");
    })
    .catch((error) => {
        console.error("Erro ao adicionar usuário", error);
    });
}