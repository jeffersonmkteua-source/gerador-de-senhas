const gerarBtn = document.getElementById('gerarSenha');
const copiarBtn = document.getElementById('copiarSenha');
const senhaOutput = document.getElementById('senhaGerada');
const tamanhoInput = document.getElementById('tamanhoSenha');

const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+{}[]';

function gerarSenha(tamanho) {
    let senha = '';
    for (let i = 0; i < tamanho; i++) {
        senha += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
    return senha;
}

gerarBtn.addEventListener('click', () => {
    const tamanho = parseInt(tamanhoInput.value);
    if (!tamanho || tamanho < 4) {
        alert('Digite um tamanho válido (mínimo 4 caracteres).');
        return;
    }
    const senha = gerarSenha(tamanho);
    senhaOutput.value = senha;
});

copiarBtn.addEventListener('click', () => {
    senhaOutput.select();
    document.execCommand('copy');
    alert('Senha copiada para a área de transferência!');
});