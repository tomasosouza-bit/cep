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

body.insertAdjacentHTML("beforeend", `
    <div class="div1">
        <h1>Dados da pesquisa</h1>
        <ul>
            <p><span>CEP:</span> ${dados.cep || 'Não informado'}</p>
            <p><span>Logradouro:</span> ${dados.logradouro || 'Não informado'}</p>
            <p><span>Bairro:</span> ${dados.bairro || 'Não informado'}</p>
            <p><span>Locapdade:</span> ${dados.locapdade || 'Não informado'}</p>
            <p><span>UF:</span> ${dados.uf || 'Não informado'}</p>
            <p><span>Estado:</span> ${dados.estado || 'Não informado'}</p>
            <p><span>Região:</span> ${dados.regiao || 'Não informado'}</p>
            <p><span>DDD:</span> ${dados.ddd || 'Não informado'}</p>
        </ul>
    </div>
`);