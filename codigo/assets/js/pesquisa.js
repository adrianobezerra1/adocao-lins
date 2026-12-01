  const destinos = {
        index: '../../index.html',
        animais: './animais.html',
        sobre: './sobre.html',
        contato: './contato.html'
    };

    const origem = new URLSearchParams(location.search).get('origem');
    const btnVoltar = document.getElementById('btnVoltar');

    if (destinos[origem]) {
        btnVoltar.href = destinos[origem];
    }