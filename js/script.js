const inputSenha = document.getElementById('inPassword');
const valid = document.getElementById('isValid');

let pinReal = '';
let tentativas = 0;
const MAX_TENTATIVAS = 3;
const PIN_CORRETO = '1234';

inputSenha.addEventListener('input', (e) => {
    valid.textContent = '';

    // Remove qualquer caractere que não seja número ou asterisco
    const valorAtual = e.target.value;

    // Se o usuário apagou caracteres
    if (valorAtual.length < pinReal.length) {
        pinReal = pinReal.slice(0, valorAtual.length);
    } else {
        // Pega apenas os novos dígitos adicionados (funciona até se colar)
        const novosCaracteres = valorAtual.slice(pinReal.length).replace(/\D/g, '');
        pinReal += novosCaracteres;
    }

    // Garante no máximo 4 dígitos
    pinReal = pinReal.slice(0, 4);

    // Atualiza o campo visualmente com asteriscos
    e.target.value = '*'.repeat(pinReal.length);

    // Verifica quando completar 4 dígitos
    if (pinReal.length === 4) {
        inputSenha.disabled = true; // Trava o input enquanto valida

        if (pinReal === PIN_CORRETO) {
            valid.style.color = '#ffffff';
            valid.textContent = 'Acesso autorizado...';

            setTimeout(() => {
                window.location.href = './src/pages/account.html';
            }, 300);
        } else {
            tentativas++;

            setTimeout(() => {
                pinReal = '';
                e.target.value = '';

                if (tentativas >= MAX_TENTATIVAS) {
                    valid.textContent = 'Conta bloqueada! Muitas tentativas.';
                    // Mantém inputSenha.disabled = true
                } else {
                    valid.textContent = `PIN incorreto! (${tentativas}/${MAX_TENTATIVAS})`;
                    inputSenha.disabled = false;
                    inputSenha.focus(); // Devolve o foco para digitar novamente
                }
            }, 300);
        }
    }
});
