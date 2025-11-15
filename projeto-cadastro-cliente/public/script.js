document.getElementById("formCadastro").addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const cpf = document.getElementById("cpf").value;
    const idade = document.getElementById("idade").value;

    const resposta = await fetch("/api/clientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, cpf, idade })
    });

    const data = await resposta.json();

    const msg = document.getElementById("mensagem");
    msg.textContent = data.message || data.error;

    if (resposta.ok) {
        msg.style.color = "green";
        msg.style.textAlign = "center";
        document.getElementById("formCadastro").reset();
    } else {
        msg.style.color = "red";
        msg.style.textAlign = "center";
    }
});
