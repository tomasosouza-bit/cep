async function loadData(cepUsuario) {
    const RESPONSE = await fetch(`https://viacep.com.br/ws/${cepUsuario}/json/`);
    if (!RESPONSE.ok) {
        console.log(RESPONSE.status);
        return false;
    }
    return RESPONSE.json();
}


let cep = Number(prompt("Digite o seu cep: "));

let dados = await loadData(cep)


let body = document.querySelector("body");
body.innerHTML = `
<div>
<h1>Dados da pesquisa</h1>
    <ul>
        <p><span>Cep:</span> ${dados.cep}</p>
        <p><span>Logradouro:</span> ${dados.logradouro}</p>
        <p><span>Bairro: </span>${dados.bairro}</p>
        <p><span>Localidade:</span> ${dados.localidade}</p>
        <p><span>UF: </span> ${dados.uf}</p>
        <p><span>Estado:</span> ${dados.estado}</p>
        <p>Região: </span>${dados.regiao}</p>
        <p><span>DDD: </span>${dados.ddd}</p>
    </ul>
    
    </div>
    `
