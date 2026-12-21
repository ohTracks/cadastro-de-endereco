document.getElementById("zipCode").addEventListener("blur", (evento) => {
  const elemento = evento.target;
  const cepInformado = elemento.value;

  if (!(cepInformado.length === 8)) return;

  fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
    .then(response => response.json())
    .then(data => {
        if (!data.erro){
            document.getElementById("street").value = data.logradouro;
            document.getElementById("neighborhood").value = data.bairro;
            document.getElementById("city").value = data.localidade;
            document.getElementById("state").value = data.uf
        } else {
            alert("CEP não encontrado.")
        }
    })
    .catch(error => console.error("Erro ao buscar cep", error))
});
